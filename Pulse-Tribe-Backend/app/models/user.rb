class User < ApplicationRecord
  has_secure_password
  validates :email, presence: true, uniqueness: { case_sensitive: false }
  after_create :send_welcome_message
  has_many :posts
  has_many :comments, dependent: :destroy
  has_many :sessions, dependent: :destroy
  normalizes :email, with: ->(e) { e.strip.downcase }

  private

  def send_welcome_message
    puts "Welcome #{name} to Pulse Tribe"
  end
end
