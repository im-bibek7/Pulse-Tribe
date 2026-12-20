class SessionsController < ApplicationController
  allow_unauthenticated_access only: %i[ new create ]
  rate_limit to: 5, within: 3.minutes, only: :create,
    with: -> { render json: { error: "Try again at #{(Time.now() + 3.minutes).strftime("%H:%M")} IST" }, status: :too_many_requests }

  def new
  end

  def show
    response.headers["Cache-Control"] = "no-store"
    render json: { user: Current.user.as_json(only: %i[ id name email ]) }
  end

  def create
    if user = User.authenticate_by(email: params[:email], is_deleted: false, password: params[:password])
      start_new_session_for user
      render json: { user: user.as_json(only: %i[ id name email ]) }, status: :created
    else
      render json: { error: "Invalid email or password." }, status: :unauthorized
    end
  end

  def destroy
    terminate_session
    head :no_content
  end
end
