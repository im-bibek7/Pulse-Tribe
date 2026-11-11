class User < ApplicationRecord
    has_secure_password
  validates :email, presence: { strict: true }, uniqueness: true
  validates :password, presence: { strict: true }
  after_validation :downcase_email
  after_create :send_welcome_message
  has_many :posts

  private

  def send_welcome_message
    puts "Welcome #{name} to Pulse Tribe"
  end

    def downcase_email
       self.email=email.downcase
    end

end
