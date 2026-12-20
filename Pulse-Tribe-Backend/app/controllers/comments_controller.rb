class CommentsController < ApplicationController

  def index
    # post = Post.find(params[:post_id])

    comments = Comment.where(post_id: params[:post_id]).select(:id,:content,:user_id).includes(:user)

    render json: comments.as_json(
      include: { user: { only: %i[id name] } },
      except: [:user_id]
    ), status: :ok
  end

  def show
    comment = Current.user.comments.find(params[:id])
    render json: comment, status: :ok
  end

  def create
    new_comment = Current.user.comments.build(build_params)
    puts "new comment contains for bibek: #{new_comment.inspect}"
    if new_comment.save
      render json: new_comment, status: :created
    else
      render json: { errors: new_comment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    comment = Current.user.comments.find(params[:id])
    comment.destroy!
    head :no_content
    rescue Exception => e
      render json: { errors: e.message }, status: :unprocessable_entity

  end

  def update
    comment = Current.user.comments.find(params[:id]) # raises ActiveRecord::RecordNotFound if missing
    comment.update!(build_params)                     # raises ActiveRecord::RecordInvalid if invalid

    render json: { comment: comment }, status: :ok
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Comment not found" }, status: :not_found
  rescue ActiveRecord::RecordInvalid => e
    render json: { errors: e.record.errors.full_messages }, status: :unprocessable_entity
  end

  private

  def build_params
    puts "params for bibek: #{params.inspect}"
    (params.key?(:comment) ? params.require(:comment) : params).permit(:content,:post_id)
  end
end
