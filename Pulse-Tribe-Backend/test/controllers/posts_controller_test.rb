require "test_helper"

class PostsControllerTest < ActionDispatch::IntegrationTest
  test "posts require a server session" do
    get "/v1/posts", params: { email: users(:one).email }
    assert_response :unauthorized

    assert_no_difference "Post.count" do
      post "/v1/posts", params: { email: users(:one).email, title: "Test", content: "Test" }, as: :json
    end
    assert_response :unauthorized
  end

  test "query and body emails cannot select another user's posts" do
    post session_path, params: { email: users(:one).email, password: "password" }, as: :json

    get "/v1/posts", params: { email: users(:two).email }
    assert_response :success
    assert_equal [ posts(:one).id ], response.parsed_body.map { |post| post["id"] }

    assert_difference "Post.count", 1 do
      post "/v1/posts", params: {
        email: users(:two).email, title: "My post", content: "Hello"
      }, as: :json
    end
    assert_response :created
    assert_equal users(:one).id, Post.order(:id).last.user_id

    assert_difference "Post.count", 1 do
      post "/v1/posts", params: {
        post: { title: "Nested post", content: "Nested content", email: users(:two).email }
      }, as: :json
    end
    assert_response :created
    assert_equal users(:one).id, Post.order(:id).last.user_id
  end
end
