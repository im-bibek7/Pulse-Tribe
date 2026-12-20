class Message < ApplicationRecord
  belongs_to :user
  after_create_commit :broadcast_message

  private

  def broadcast_message
    ActionCable.server.broadcast("chat_room_#{room_id}", as_json)
  end
end
