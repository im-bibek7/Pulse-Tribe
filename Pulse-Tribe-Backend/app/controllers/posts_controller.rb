class PostsController < ApplicationController

    def index
      user = User.find_by(email: params[:email])

      if user
        posts = user.posts
        render json: posts, status: :ok
      else
        render json: { error: "No posts found for the user" }, status: :not_found
      end
    end

    def create
        post = Post.new(post_params)
        post.user_id=User.find_by(email: params[:email])&.id
        if post.save
            render status: :created
        else
            render json: {error: "Post cannot be saved for the user"}, status: :unprocessable_entity
        end
    end

    private

    def post_params
        params.require(:post).permit(:email, :title, :content)
    end

end
