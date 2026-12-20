Rails.application.routes.draw do
  resources :messages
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

        get "likes/posts", to: "likes#show_post_likes"
        get "likes/comments", to: "likes#show_comment_likes"

        resources :posts do
          post "likes", to: "likes#create_post_like", as: :create_post_like

        resources :comments do 
          post "likes", to: "likes#create_comment_like", as: :create_comment_like
        end
      end

      resources :comments

      
  end
end
