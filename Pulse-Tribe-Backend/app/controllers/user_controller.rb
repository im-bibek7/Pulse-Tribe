class UserController < ApplicationController

    def create
       user = User.new(user_params)
          if user.save
#              session[:user_id] = user.id
             render status: :created
          else
             render status: :unprocessable_entity
          end
    end

    def show
        user = User.find_by(email: params[:email])
        if user&.authenticate(params[:password])
#             session[:user_id] = user.id
              render json: user, status: :ok
        else
            render json: { error:["Invalid username or password"] }, status: :unauthorized
        end
    end

    private

    def user_params
      params.require(:user).permit(:name, :email, :password)
    end
end
