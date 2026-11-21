class CommentsController < ApplicationController

  def index
    # post = Post.find(params[:post_id])

    comments = Comment.where(post_id: params[:post_id]).select(:id,:content,:user_id).includes(:user)

    render json: comments.as_json(
      include: { user: { only: %i[id name] } },
      except: [:id,:user_id]
    ), status: :ok
  end

  def show
    comment = Current.user.comments.find(params[:id])
    render json: comment, status: :ok
  end

  def create
    new_comment = Current.user.comments.build(build_params)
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
  end


  private

  def build_params
    (params.key?(:comment) ? params.require(:comment) : params).permit(:content,:post_id)
  end
end
