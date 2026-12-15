import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Heart, Plus, Minus, ShoppingBag, ShieldCheck, Store, MapPin, Star, Send, Edit2, Trash2 } from 'lucide-react';
import { VerifiedBadge } from '../common/VerifiedBadge';
import { StarRating } from '../common/StarRating';
import { getProductRating } from '../../lib/productReviews';
import { translate } from '../../lib/i18n';
import { APP_IMAGES, resolveAppImage } from '../../assets/appImages';

export const ProductDetailModal: React.FC = () => {
  const {
    activeProductModal,
    setActiveProductModal,
    addToCart,
    user,
    toggleFavoriteProduct,
    setBrandCollectionId,
    setCustomerTab,
    setViewRole,
    brands,
    productReviews,
    canWriteProductReviews,
    saveProductReview,
    deleteProductReview,
    authSession,
    openLoginPage,
    language
  } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [isSavingReview, setIsSavingReview] = useState(false);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);
  const reviewFormRef = useRef<HTMLFormElement>(null);
  const product = activeProductModal;
  const currentCustomerReview = product
    ? productReviews.find(
        (review) =>
          review.productId === product.id &&
          (review.customerId === authSession.userId ||
            review.customerId.trim().toLowerCase() === authSession.email.trim().toLowerCase())
      )
    : undefined;

  useEffect(() => {
    setSelectedRating(currentCustomerReview?.rating || 0);
    setReviewComment(currentCustomerReview?.comment || '');
  }, [product?.id, currentCustomerReview?.id]);

  if (!product) return null;
  const t = (text: string) => translate(language, text);

  const isFavorite = user.favoriteProductIds.includes(product.id);
  const brand = brands.find((b) => b.id === product.brandId);
  const customerReviews = productReviews
    .filter((review) => review.productId === product.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const canReview = canWriteProductReviews;
  const productRating = getProductRating(product, productReviews);

  const handleBrandClick = () => {
    setActiveProductModal(null);
    setBrandCollectionId(product.brandId);
    setViewRole('customer');
    setCustomerTab('marketplace');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#26332B]/50 backdrop-blur-xs transition-opacity"
        onClick={() => setActiveProductModal(null)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-[#FFFFFF] rounded-2xl eco-shadow-modal overflow-hidden z-10 max-h-[92vh] flex flex-col md:flex-row border border-[#DCE4DB]">
        {/* Close Button */}
        <button
          onClick={() => setActiveProductModal(null)}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#26332B] shadow-sm transition-colors"
          title={t('Close')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Product Image Gallery */}
        <div className="md:w-1/2 bg-[#F7F8F2] relative flex items-center justify-center min-h-[260px] md:min-h-full">
          <img
            src={resolveAppImage(product.image)}
            alt={t(product.name)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover max-h-[360px] md:max-h-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src = APP_IMAGES.productBambooGoods;
            }}
          />
          <button
            onClick={() => toggleFavoriteProduct(product.id)}
            className={`absolute top-4 left-4 p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm ${
              isFavorite
                ? 'bg-white text-[#D9534F]'
                : 'bg-white/80 text-[#718078] hover:text-[#26332B]'
            }`}
            title={t(isFavorite ? 'Remove from favorites' : 'Add to favorites')}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Right Column: Information & Actions */}
        <div className="md:w-1/2 p-5 sm:p-6 overflow-y-auto flex flex-col justify-between space-y-4">
          <div>
            {/* Category & Status */}
            <div className="flex items-center gap-2 text-xs text-[#718078] mb-1.5">
              <span className="font-medium text-[#286B4A]">{t(product.category)}</span>
              <span>·</span>
              <span>{t(product.inStock ? 'In Stock in Phnom Penh' : 'Out of Stock')}</span>
            </div>

            {/* Product Title */}
            <h2 className="text-xl sm:text-2xl font-bold text-[#26332B] font-heading leading-tight mb-2">
              {t(product.name)}
            </h2>

            {/* Price & Eco points teaser */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-bold text-[#286B4A] font-heading tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs text-[#718078] bg-[#F7F8F2] px-2.5 py-1 rounded-md border border-[#DCE4DB]">
                {t('Earns')} {Math.floor(product.price)} {t('reward pts')}
              </span>
            </div>

            {/* Seller Info Card */}
            <div className="p-3 rounded-xl bg-[#F7F8F2] border border-[#DCE4DB] flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#DCE4DB] flex items-center justify-center text-sm shadow-xs">
                  {brand?.logo || <Store className="w-4 h-4 text-[#286B4A]" />}
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#26332B]">{t(product.brandName)}</h4>
                  <p className="text-[11px] text-[#718078] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#286B4A]" />
                    <span>{t(brand?.district || 'Phnom Penh')}</span>
                  </p>
                  {brand?.status === 'active' && <VerifiedBadge compact />}
                </div>
              </div>
              <button
                onClick={handleBrandClick}
                className="text-xs text-[#286B4A] font-semibold hover:underline"
              >
                {t('View Shop')}
              </button>
            </div>

            {/* Description */}
            <div className="space-y-2 mb-4 text-xs text-[#26332B] leading-relaxed">
              <h4 className="font-semibold text-xs text-[#718078] uppercase tracking-wider">
                {t('Product Details')}
              </h4>
              <p>{t(product.description)}</p>
            </div>

            {/* Verified Sustainability Justification Section */}
            <div className="bg-[#EDF4EB] p-3.5 rounded-xl border border-[#A8C5A0]/60 space-y-1.5 mb-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#286B4A]">
                <ShieldCheck className="w-4 h-4 text-[#286B4A]" />
                <span>{t('Why This Product Is on ecocommune')}</span>
              </div>
              <p className="text-xs text-[#26332B]/90 leading-relaxed">
                {t(product.sustainabilityNote)}
              </p>
            </div>

            <section className="mb-4 space-y-3 border-t border-[#DCE4DB] pt-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-[#26332B]">{t('Customer reviews')}</h3>
                <StarRating rating={productRating.rating} count={productRating.count} />
              </div>

              {canReview ? (
                <form
                  ref={reviewFormRef}
                  onSubmit={(event) => {
                    event.preventDefault();
                    setIsSavingReview(true);
                    void saveProductReview({
                      productId: product.id,
                      rating: selectedRating,
                      comment: reviewComment
                    }).finally(() => setIsSavingReview(false));
                  }}
                  className="space-y-2 rounded-xl border border-[#DCE4DB] bg-[#F7F8F2] p-3"
                >
                  <p className="text-[11px] font-semibold text-[#26332B]">
                    {t(currentCustomerReview ? 'Update your rating' : 'Rate this product')}
                  </p>
                  <div className="flex items-center gap-1" role="group" aria-label={t('Select a star rating')}>
                    {Array.from({ length: 5 }, (_, index) => {
                      const rating = index + 1;
                      return (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setSelectedRating(rating)}
                          aria-label={`${rating} ${rating === 1 ? 'star' : 'stars'}`}
                          aria-pressed={selectedRating === rating}
                          className="rounded p-1 text-[#E6B84A] hover:bg-amber-100"
                        >
                          <Star className={`h-5 w-5 ${rating <= selectedRating ? 'fill-current' : ''}`} />
                        </button>
                      );
                    })}
                    <span className="ml-1 text-[11px] text-[#718078]">
                      {selectedRating ? `${selectedRating} ${t('out of 5')}` : t('Choose a rating')}
                    </span>
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={(event) => setReviewComment(event.target.value)}
                    maxLength={500}
                    rows={2}
                    placeholder={t('Share a few thoughts (optional)')}
                    className="w-full resize-y rounded-lg border border-[#DCE4DB] bg-white px-3 py-2 text-xs text-[#26332B] outline-none focus:border-[#286B4A]"
                  />
                  <button
                    type="submit"
                    disabled={selectedRating === 0 || isSavingReview}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#286B4A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1F543A] disabled:cursor-not-allowed disabled:bg-[#A8C5A0]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {t(isSavingReview ? 'Saving...' : currentCustomerReview ? 'Update review' : 'Submit review')}
                  </button>
                </form>
              ) : (
                <p className="rounded-xl bg-[#F7F8F2] p-3 text-[11px] text-[#718078]">
                  {!authSession.isAuthenticated
                    ? t('Customer accounts can submit a product rating.')
                    : authSession.role !== 'customer'
                      ? t('Only customer accounts can submit a product rating.')
                      : t('Connect a Supabase customer account to save reviews to the database.')}
                  {!authSession.isAuthenticated && (
                    <button
                      type="button"
                      onClick={openLoginPage}
                      className="ml-1 font-semibold text-[#286B4A] hover:underline"
                    >
                      {t('Sign In')}
                    </button>
                  )}
                </p>
              )}

              {customerReviews.length ? (
                <div className="space-y-2">
                  {customerReviews.map((review) => (
                    <article key={review.id} className="rounded-xl border border-[#DCE4DB] bg-white p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#26332B]">{review.customerName}</span>
                        <div className="flex items-center gap-2">
                          <time className="text-[10px] text-[#718078]" dateTime={review.createdAt}>
                            {new Date(review.createdAt).toLocaleDateString()}
                          </time>
                          {canReview &&
                            (review.customerId === authSession.userId ||
                              review.customerId.trim().toLowerCase() === authSession.email.trim().toLowerCase()) && (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  title={t('Edit your review')}
                                  aria-label={t('Edit your review')}
                                  onClick={() => {
                                    setSelectedRating(review.rating);
                                    setReviewComment(review.comment);
                                    reviewFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                  }}
                                  className="rounded-md p-1 text-[#286B4A] hover:bg-[#EDF4EB]"
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  title={t('Delete your review')}
                                  aria-label={t('Delete your review')}
                                  disabled={deletingReviewId === review.id}
                                  onClick={() => {
                                    if (!window.confirm(t('Delete your review?'))) return;
                                    setDeletingReviewId(review.id);
                                    void deleteProductReview(review.id)
                                      .finally(() => setDeletingReviewId(null));
                                  }}
                                  className="rounded-md p-1 text-[#D9534F] hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            )}
                        </div>
                      </div>
                      <div className="mt-1">
                        <StarRating rating={review.rating} />
                      </div>
                      {review.comment && (
                        <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-[#53635A]">{review.comment}</p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-[#718078]">{t('No customer reviews yet. Be the first to rate this product.')}</p>
              )}
            </section>
          </div>

          {/* Action Row */}
          <div className="pt-3 border-t border-[#DCE4DB] space-y-3">
            <div className="flex items-center gap-3">
              {/* Quantity Stepper */}
              <div className="flex items-center border border-[#DCE4DB] rounded-xl bg-[#F7F8F2] p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-[#26332B] hover:bg-[#DCE4DB] rounded-lg transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-semibold text-sm tabular-nums text-[#26332B]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 flex items-center justify-center text-[#26332B] hover:bg-[#DCE4DB] rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Bag CTA */}
              <button
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product, quantity);
                  setActiveProductModal(null);
                }}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-xs transition-colors ${
                  product.inStock
                    ? 'bg-[#286B4A] hover:bg-[#1F543A] text-white'
                    : 'bg-[#DCE4DB] text-[#718078] cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {product.inStock
                    ? `${t('Add to Bag')} · $${(product.price * quantity).toFixed(2)}`
                    : t('Currently Unavailable')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
