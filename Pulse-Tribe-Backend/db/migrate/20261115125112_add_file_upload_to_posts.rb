class AddFileUploadToPosts < ActiveRecord::Migration[8.1]
  def change
    add_column :posts, :image, :binary
  end
end
