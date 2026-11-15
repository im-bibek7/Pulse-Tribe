require "test_helper"

class UserControllerTest < ActionDispatch::IntegrationTest
  test "registration creates a signed-in user without exposing the password digest" do
    assert_difference [ "User.count", "Session.count" ], 1 do
      post register_user_index_path, params: {
        user: { name: "New user", email: " NEW@EXAMPLE.COM ", password: "password" }
      }, as: :json
    end

    assert_response :created
    assert_equal "new@example.com", response.parsed_body.dig("user", "email")
    assert_nil response.parsed_body.dig("user", "password_digest")
    assert cookies[:session_id]

    get session_path
    assert_response :success
    assert_equal "new@example.com", response.parsed_body.dig("user", "email")
  end

  test "invalid registration does not create a user or session" do
    assert_no_difference [ "User.count", "Session.count" ] do
      post register_user_index_path, params: {
        user: { email: users(:one).email, password: "password" }
      }, as: :json
    end

    assert_response :unprocessable_entity
    assert response.parsed_body["errors"].present?
  end

  test "user details require authentication and cannot expose another user's details" do
    get user_path(users(:two))
    assert_response :unauthorized

    post session_path, params: { email: users(:one).email, password: "password" }, as: :json

    get user_path(users(:two))
    assert_response :not_found

    get user_path(users(:one))
    assert_response :success
    assert_equal users(:one).email, response.parsed_body["email"]
    assert_nil response.parsed_body["password_digest"]
  end
end
