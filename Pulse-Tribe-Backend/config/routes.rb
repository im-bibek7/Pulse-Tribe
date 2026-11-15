Rails.application.routes.draw do
  resource :session
  resources :passwords, param: :token
  resources :posts
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Defines the root path route ("/")

#   post "/v1/user/register" , to: "user#create"
#   post "/v1/user/login" , to: "user#get"


  scope :v1 do
      resources :user do
          collection do
              post :register, to: "user#create"
              post :login, to: "user#show"
          end
      resources :post
      end

      resources :posts
  end




end
