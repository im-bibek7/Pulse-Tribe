Rails.application.routes.draw do
  resource :session
  resources :passwords, param: :token
  resources :posts

  scope :v1 do
      resources :user do
          collection do
              post :register, to: "user#create"
              post :login, to: "sessions#create"
          end
      resources :post
      end

      resources :posts do
        resources :comments
      end

      resources :comments
  end
end
