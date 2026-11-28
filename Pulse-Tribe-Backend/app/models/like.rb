class Like < ApplicationRecord
  belongs_to :user
  belongs_to :post, optional: true
  belongs_to :comment, optional: true

  validates :user_id, uniqueness: { scope: :post_id }, if: -> { post_id.present? }
  validates :user_id, uniqueness: { scope: :comment_id }, if: -> { comment_id.present? }

  validate :exactly_one_target

  private

  def exactly_one_target
    targets = [post_id, comment_id].compact
    errors.add(:base, "must belong to exactly one post or comment") unless targets.one?
  end
end
