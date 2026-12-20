require 'rails_helper'

RSpec.describe User, type: :model do
  # pending "add some examples to (or delete) #{__FILE__}"

  it "should create a user with valid attributes" do
    user = User.new(name: "Test User", email: "test@example.com", password: "password", password_confirmation: "password")
    expect(user).to be_valid
  end
end
