require "test_helper"

class SessionsControllerTest < ActionDispatch::IntegrationTest
  setup { @user = users(:one) }

  test "current session requires a signed cookie" do
    get session_path

    assert_response :unauthorized
  end

  test "sign in returns the user and creates a server session" do
    assert_difference "Session.count", 1 do
      post session_path, params: { email: @user.email, password: "password" }, as: :json
    end

    assert_response :created
    assert cookies[:session_id]
    assert_match(/httponly/i, response.headers["Set-Cookie"])
    assert_match(/samesite=lax/i, response.headers["Set-Cookie"])
    assert_equal @user.email, response.parsed_body.dig("user", "email")
    assert_nil response.parsed_body.dig("user", "password_digest")

    get session_path

    assert_response :success
    assert_equal @user.id, response.parsed_body.dig("user", "id")
    assert_equal "no-store", response.headers["Cache-Control"]
  end

  test "legacy login route also creates a server session" do
    post login_user_index_path, params: { email: @user.email, password: "password" }, as: :json

    assert_response :created
    assert cookies[:session_id]
  end

  test "sign in normalizes email like registration" do
    post session_path, params: { email: " ONE@EXAMPLE.COM ", password: "password" }, as: :json

    assert_response :created
    assert_equal @user.id, response.parsed_body.dig("user", "id")
  end

  test "incorrect credentials cannot create a session" do
    assert_no_difference "Session.count" do
      post session_path, params: { email: @user.email, password: "wrong" }, as: :json
    end

    assert_response :unauthorized
    assert_nil cookies[:session_id]
  end

  test "an unsigned cookie cannot authenticate" do
    session = @user.sessions.create!
    cookies[:session_id] = session.id.to_s

    get session_path

    assert_response :unauthorized
  end

  test "a deleted server session invalidates the browser cookie" do
    post session_path, params: { email: @user.email, password: "password" }, as: :json
    assert_response :created
    Session.order(:id).last.destroy!

    get session_path

    assert_response :unauthorized
  end

  test "deleted users cannot sign in or continue an existing session" do
    post session_path, params: { email: @user.email, password: "password" }, as: :json
    assert_response :created

    @user.update_columns(is_deleted: true)

    get session_path
    assert_response :unauthorized

    post session_path, params: { email: @user.email, password: "password" }, as: :json
    assert_response :unauthorized
  end

  test "logout destroys the server session" do
    post session_path, params: { email: @user.email, password: "password" }, as: :json
    assert_response :created

    assert_difference "Session.count", -1 do
      delete session_path
    end

    assert_response :no_content
    assert_empty cookies[:session_id]

    get session_path
    assert_response :unauthorized
  end
end
