class ChangeDefaultForIsDeletedInUsers < ActiveRecord::Migration[8.1]
  def change
    change_column_default :users, :is_deleted, from: nil, to: false
  end
end
