class Like < ApplicationRecord
  belongs_to :user
  belongs_to :likeable, polymorphic: true, optional: true

  validates :user_id, uniqueness: { scope: :likeable_id }, if: -> { likeable_id.present? }

  validate :exactly_one_target

  private

  def exactly_one_target
    targets = [likeable_id].compact
    errors.add(:base, "must belong to exactly one likeable type") unless targets.one?
  end
end
