class MakeLikesPolymorphic < ActiveRecord::Migration[8.1]
  def up
    invalid_count = select_value(<<~SQL).to_i
      SELECT COUNT(*) FROM likes
      WHERE (post_id IS NULL AND comment_id IS NULL)
         OR (post_id IS NOT NULL AND comment_id IS NOT NULL)
    SQL

    raise "Found likes without exactly one target; resolve them before migrating" if invalid_count.positive?

    add_column :likes, :likeable_type, :string unless column_exists?(:likes, :likeable_type)
    add_column :likes, :likeable_id, :bigint unless column_exists?(:likes, :likeable_id)

    execute <<~SQL
      UPDATE likes
      SET likeable_type = 'Post', likeable_id = post_id
      WHERE post_id IS NOT NULL
    SQL

    execute <<~SQL
      UPDATE likes
      SET likeable_type = 'Comment', likeable_id = comment_id
      WHERE comment_id IS NOT NULL
    SQL

    duplicate_count = select_value(<<~SQL).to_i
      SELECT COUNT(*) FROM (
        SELECT 1 FROM likes
        GROUP BY user_id, likeable_type, likeable_id
        HAVING COUNT(*) > 1
      ) duplicate_likes
    SQL

    raise "Found duplicate likes for the same user and target; resolve them before migrating" if duplicate_count.positive?

    change_column_null :likes, :likeable_type, false
    change_column_null :likes, :likeable_id, false

    remove_index :likes, name: "index_likes_on_user_and_post", if_exists: true
    remove_index :likes, name: "index_likes_on_user_and_comment", if_exists: true
    remove_foreign_key :likes, :posts if foreign_key_exists?(:likes, :posts)
    remove_foreign_key :likes, :comments if foreign_key_exists?(:likes, :comments)
    remove_index :likes, name: "index_likes_on_post_id", if_exists: true
    remove_index :likes, name: "index_likes_on_comment_id", if_exists: true
    remove_column :likes, :post_id
    remove_column :likes, :comment_id

    unless index_exists?(:likes, %i[likeable_type likeable_id])
      add_index :likes, %i[likeable_type likeable_id], name: "index_likes_on_likeable"
    end
    unless index_exists?(:likes, %i[user_id likeable_type likeable_id], unique: true)
      add_index :likes, %i[user_id likeable_type likeable_id],
                unique: true, name: "index_likes_on_user_and_likeable"
    end
  end

  def down
    unsupported_count = select_value(<<~SQL).to_i
      SELECT COUNT(*) FROM likes
      WHERE likeable_type NOT IN ('Post', 'Comment')
    SQL

    raise "Cannot roll back likes for types other than Post and Comment" if unsupported_count.positive?

    add_reference :likes, :post, foreign_key: true
    add_reference :likes, :comment, foreign_key: true

    execute <<~SQL
      UPDATE likes
      SET post_id = likeable_id
      WHERE likeable_type = 'Post'
    SQL

    execute <<~SQL
      UPDATE likes
      SET comment_id = likeable_id
      WHERE likeable_type = 'Comment'
    SQL

    remove_index :likes, name: "index_likes_on_user_and_likeable"
    remove_index :likes, name: "index_likes_on_likeable"
    remove_column :likes, :likeable_type
    remove_column :likes, :likeable_id

    add_index :likes, %i[user_id post_id], unique: true,
              name: "index_likes_on_user_and_post"
    add_index :likes, %i[user_id comment_id], unique: true,
              name: "index_likes_on_user_and_comment"
  end
end
