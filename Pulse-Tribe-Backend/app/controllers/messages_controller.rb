class MessagesController < ApplicationController
  ActionCable.server.broadcast(
    "chat_room_#{message.room_id}",
    {
      id: message.id,
      body: message.body,
      user_id: message.user_id,
      created_at: message.created_at
    }
  )
end
