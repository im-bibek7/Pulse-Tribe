module ApplicationCable
  class Connection < ActionCable::Connection::Base
    identified_by :current_user
    def connect
      self.current_user = find_verified_user
    end

    private

    def find_verified_user
      # Example using session/cookie auth; adapt to your auth flow
      if (user_id = cookies.signed[:user_id])
        Current.user || reject_unauthorized_connection
      else
        reject_unauthorized_connection
      end
    end

  end
end
