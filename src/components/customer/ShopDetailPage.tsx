import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, ArrowRight, ExternalLink, Heart, Leaf, MapPin, Navigation, Phone, RefreshCw, ShieldCheck, ShoppingBag, Sparkles, Clock } from 'lucide-react';
import { ProductCategory } from '../../types';
import { VerifiedBadge } from '../common/VerifiedBadge';
import { translate } from '../../lib/i18n';
import { resolveAppImage } from '../../assets/appImages';

export const ShopDetailPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const {
    activeShopModal,
    setActiveShopModal,
    products,
    setActiveProductModal,
    addToCart,
    user,
    toggleFavoriteBrand,
    language
  } = useApp();

  if (!activeShopModal) return null;

  const t = (text: string) => translate(language, text);
  const shop = activeShopModal;
  const isFavorite = user.favoriteBrandIds.includes(shop.id);
  const shopProducts = products;
  const categories = [
    { name: 'Reusable Products' as const, label: 'Reusable', icon: <RefreshCw className="h-4 w-4" /> },
    { name: 'Recycled Products' as const, label: 'Recycled', icon: <Leaf className="h-4 w-4" /> },
    { name: 'Plastic-Free Alternatives' as const, label: 'Plastic-Free', icon: <ShieldCheck className="h-4 w-4" /> }
  ].map((category) => ({
    ...category,
    count: shopProducts.filter((product) => product.category === category.name).length,
    image: shopProducts.find((product) => product.category === category.name)?.image
  })).filter((category) => category.count > 0);
  const visibleProducts = selectedCategory === 'All'
    ? shopProducts
    : shopProducts.filter((product) => product.category === selectedCategory);
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${shop.coordinates.lat},${shop.coordinates.lng}`;
  const scrollToProducts = () => {
    document.getElementById('shop-products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="container mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <button
        onClick={() => setActiveShopModal(null)}
        className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-[#286B4A] hover:bg-[#EDF4EB]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('Back')}
      </button>

      <section className="overflow-hidden rounded-3xl border border-[#DCE4DB] bg-white">
        <div className="relative h-56 bg-[#F7F8F2] sm:h-72">
          {shop.image ? (
            <img
              src={shop.image}
              alt={shop.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : shop.logoImage ? (
            <div className="flex h-full w-full items-center justify-center bg-white p-8">
              <img src={shop.logoImage} alt={`${shop.name} logo`} className="max-h-full max-w-full object-contain" />
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-7xl text-[#286B4A]">
              {shop.logo}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-8">
            <div className="text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-black/40 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D7E8C9]">
                  {t(shop.category)}
                </span>
                {shop.status === 'active' && <VerifiedBadge />}
              </div>
              <h1 className="mt-2 font-heading text-2xl font-bold leading-tight sm:text-4xl">{shop.name}</h1>
            </div>
            <button
              onClick={() => toggleFavoriteBrand(shop.id)}
              className={`shrink-0 rounded-full p-3 shadow-sm transition-colors ${
                isFavorite ? 'bg-white text-[#D9534F]' : 'bg-white/90 text-[#26332B] hover:bg-white'
              }`}
              aria-label={t(isFavorite ? 'Remove shop from favorites' : 'Save shop to favorites')}
              title={t(isFavorite ? 'Remove shop from favorites' : 'Save shop to favorites')}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#A8C5A0] bg-[#EDF4EB] px-4 py-3 text-xs text-[#286B4A]">
            <span>
              {shop.status === 'active'
                ? t('Admin-verified sustainable business · Demonstration Location')
                : shop.status === 'pending_verification'
                  ? t('Sustainability verification pending')
                  : t('Business listing inactive')}
            </span>
            <span className="font-mono text-[10px]">{t('Phnom Penh, Cambodia')}</span>
          </div>

          <p className="max-w-4xl text-sm leading-relaxed text-[#26332B]">{t(shop.fullDescription)}</p>

          <div className="grid gap-4 rounded-2xl border border-[#DCE4DB] bg-[#F7F8F2] p-4 text-sm sm:grid-cols-2 sm:p-5">
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-[#26332B]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#286B4A]" />
                <div>
                  <span className="block font-semibold">{t(shop.address)}</span>
                  <span className="text-xs text-[#718078]">{t(shop.district)}, {t('Phnom Penh')}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#26332B]">
                <Clock className="h-4 w-4 shrink-0 text-[#286B4A]" />
                <span>{t(shop.openingHours)}</span>
              </div>
            </div>
            <div className="space-y-3 sm:border-l sm:border-[#DCE4DB] sm:pl-5">
              <div className="flex items-center gap-2 text-[#26332B]">
                <Phone className="h-4 w-4 shrink-0 text-[#286B4A]" />
                <span>{t(shop.phone)}</span>
              </div>
              <div className="flex items-center gap-2 text-[#26332B]">
                <Sparkles className="h-4 w-4 shrink-0 text-[#E6B84A]" />
                <span>{t('Earn ecocommune points on-site and online')}</span>
              </div>
            </div>
          </div>

          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#286B4A] px-4 py-3 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1F543A]"
          >
            <Navigation className="h-4 w-4" />
            {t('Get Directions (Google Maps)')}
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">{t('Find your next favorite')}</p>
          <h2 className="mt-1 font-heading text-xl font-bold text-[#26332B] sm:text-2xl">{t('Shop by category')}</h2>
        </div>
        <button
          onClick={() => {
            setSelectedCategory('All');
            scrollToProducts();
          }}
          aria-pressed={selectedCategory === 'All'}
          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
            selectedCategory === 'All'
              ? 'border-[#286B4A] bg-[#286B4A] text-white'
              : 'border-[#DCE4DB] bg-white text-[#718078] hover:text-[#26332B]'
          }`}
        >
          {t('All products')} · {shopProducts.length}
        </button>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                scrollToProducts();
              }}
              aria-pressed={selectedCategory === category.name}
              className="group relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-[#26332B] text-left sm:aspect-[3/4] lg:aspect-[4/3]"
            >
              <img
                src={category.image}
                alt=""
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 p-2 text-[#286B4A] shadow-sm sm:left-4 sm:top-4">
                {category.icon}
              </span>
              <span className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <span className="block font-heading text-sm font-bold text-white sm:text-base">{t(category.label)}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-white/80">
                  {category.count} {t(category.count === 1 ? 'product' : 'products')} <ArrowRight className="h-3 w-3" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="shop-products" className="scroll-mt-24 space-y-4 pb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">{t('Shop collection')}</p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-[#26332B]">
            {selectedCategory === 'All' ? t('All essentials') : t(selectedCategory)}
          </h2>
          <p className="mt-1 text-sm text-[#718078]">{visibleProducts.length} {t(visibleProducts.length === 1 ? 'product' : 'products')}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-2xl border border-[#DCE4DB] bg-white">
              <button
                onClick={() => setActiveProductModal(product)}
                className="block aspect-square w-full overflow-hidden bg-[#F7F8F2]"
                aria-label={`${t('View')} ${t(product.name)} ${t('Details')}`}
              >
                <img src={resolveAppImage(product.image)} alt={t(product.name)} className="h-full w-full object-cover" />
              </button>
              <div className="space-y-3 p-3 sm:p-4">
                <div>
                  <p className="text-[10px] font-medium text-[#718078]">{t(product.category)}</p>
                  <button
                    onClick={() => setActiveProductModal(product)}
                    className="mt-1 line-clamp-2 min-h-9 text-left text-xs font-semibold leading-snug text-[#26332B] hover:text-[#286B4A] sm:text-sm"
                  >
                    {t(product.name)}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#DCE4DB] pt-3">
                  <span className="font-heading text-sm font-bold text-[#286B4A]">${product.price.toFixed(2)}</span>
                  <button
                    disabled={!product.inStock}
                    onClick={() => addToCart(product, 1)}
                    aria-label={product.inStock ? `${t('Add')} ${t(product.name)} ${t('to bag')}` : t('Out of stock')}
                    className="flex h-9 items-center gap-1.5 rounded-xl bg-[#286B4A] px-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#1F543A] disabled:cursor-not-allowed disabled:bg-[#DCE4DB]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {t('Add')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
