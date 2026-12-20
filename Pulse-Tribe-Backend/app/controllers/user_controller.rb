class UserController < ApplicationController
  allow_unauthenticated_access only: :create


    def create
       user = User.new(user_params)
          if user.save
             start_new_session_for user
             render json: { user: user.as_json(only: %i[ id name email ]) }, status: :created
          else
             render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
          end
    end

    def show
        if params[:id] == Current.user.id
          render json: Current.user.as_json(only: %i[ id name email ])
        else
          head :not_found
        end
    end

    private

    def user_params
      params.require(:user).permit(:name, :email, :password)
    end
end
