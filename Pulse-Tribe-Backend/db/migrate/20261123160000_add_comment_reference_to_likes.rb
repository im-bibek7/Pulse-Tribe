class AddCommentReferenceToLikes < ActiveRecord::Migration[8.1]
  def change
    add_reference :likes, :comment, null: true, foreign_key: true
    change_column_null :likes, :post_id, true
    add_index :likes, %i[user_id post_id], unique: true, name: "index_likes_on_user_and_post"
    add_index :likes, %i[user_id comment_id], unique: true, name: "index_likes_on_user_and_comment"
  end
end