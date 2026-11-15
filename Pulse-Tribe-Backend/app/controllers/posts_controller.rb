class PostsController < ApplicationController

    def index
            posts = Post.with_attached_image.includes(:user).map do |post|
                post.as_json(include: { user: { only: %i[id name] } }).merge(
                    "image_url" => post.image.attached? ? rails_blob_url(post.image) : nil
                )
            end
            render json: posts, status: :ok
    end

    def create
        post = Current.user.posts.build(post_params)
        if post.save
            render status: :created
        else
            render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
        end
    end

    private

    def post_params
        (params.key?(:post) ? params.require(:post) : params).permit(:title, :content, :image)
    end

end
