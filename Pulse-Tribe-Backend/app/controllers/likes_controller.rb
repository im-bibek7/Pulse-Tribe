class LikesController < ApplicationController
  def show_post_likes
    likes_count = Like.where.not(likeable_type: nil).where(likeable_type: "Post").group(:likeable_id).count
    liked_post_ids = Like.where(user: Current.user).where(likeable_type: "Post").pluck(:likeable_id)
    render json: { likes_count: likes_count, liked_post_ids: liked_post_ids }, status: :ok
  end

  def create_post_like
    like = Like.find_or_initialize_by(user: Current.user, likeable_type: "Post", likeable_id: params[:post_id])
    save_like(like)
  end

  def show_comment_likes
    likes_count = Like.where.not(likeable_id: nil).where(likeable_type: "Comment").group(:likeable_id).count
    render json: likes_count, status: :ok
  end

  def create_comment_like
    # comment = Comment.find(params[:comment_id])
    like = Like.find_or_initialize_by(user: Current.user,  likeable_type: "Comment", likeable_id: params[:comment_id])
    save_like(like)
  end

  private

  def save_like(like)
    if like.persisted?
      render json: like, status: :ok
      return
    end

    if like.save
      render json: like, status: :created
    else
      render json: { errors: like.errors.full_messages }, status: :unprocessable_entity
    end
  end
end
