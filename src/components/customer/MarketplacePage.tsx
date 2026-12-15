import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  Heart,
  MapPin,
  ShoppingBag,
  Store
} from 'lucide-react';
import { Brand, Product, ProductCategory } from '../../types';
import { INITIAL_PRODUCTS } from '../../data/mockData';
import { APP_IMAGES, resolveAppImage } from '../../assets/appImages';
import { VerifiedBadge } from '../common/VerifiedBadge';
import { StarRating } from '../common/StarRating';
import { getProductRating } from '../../lib/productReviews';
import { ProductReview } from '../../types';
import { translate } from '../../lib/i18n';

interface EditorialHomeProps {
  activeBrands: Brand[];
  activeBrandCollection?: Brand;
  sortedProducts: Product[];
  productReviews: ProductReview[];
  selectedCategory: ProductCategory | 'All';
  onSelectShop: (brandId: string) => void;
  onResetFilters: () => void;
}

const EditorialHome: React.FC<EditorialHomeProps> = ({
  activeBrands,
  activeBrandCollection,
  sortedProducts,
  productReviews,
  selectedCategory,
  onSelectShop,
  onResetFilters
}) => {
  const {
    language,
    searchQuery,
    setActiveProductModal,
    setActiveShopModal,
    setCustomerTab,
    addToCart,
    user,
    toggleFavoriteProduct
  } = useApp();
  const t = (text: string) => translate(language, text);
  const isKhmer = language === 'km';
  const sectionEyebrowClass = isKhmer
    ? 'text-sm leading-relaxed tracking-normal'
    : 'text-xs tracking-[0.18em]';

  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const heroSlides = [
    {
      image: APP_IMAGES.hero,
      imageAlt: 'Sustainable goods displayed in a local Cambodian shop',
      title: 'Welcome to',
      accent: 'ecocommune.',
      description: 'Shop eco-friendly essentials and support the Cambodian businesses building a more sustainable future.',
      action: 'Find Shops',
      target: 'community-shops'
    },
    {
      image: APP_IMAGES.refillStation,
      imageAlt: 'A customer refilling reusable containers at a local shop',
      title: 'Refill and reuse',
      accent: 'for a greener home.',
      description: 'Discover refillable and plastic-free essentials from local Cambodian shops.',
      action: 'Browse Products',
      target: 'home-products'
    },
    {
      image: APP_IMAGES.productBambooGoods,
      imageAlt: 'Reusable bamboo and natural care essentials',
      title: 'Make room for',
      accent: 'better everyday finds.',
      description: 'Find thoughtful alternatives for your daily routine, made to be used again and again.',
      action: 'Meet Local Shops',
      target: 'community-shops'
    }
  ];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timerId = window.setInterval(() => {
      setActiveHeroSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timerId);
  }, [heroSlides.length]);

  const scrollTo = (target: string) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const homeProducts = activeBrandCollection ? sortedProducts : sortedProducts.slice(0, 3);

  return (
    <div className="container mx-auto max-w-7xl px-4 pb-4 sm:px-6 sm:pb-8 lg:px-8 lg:pb-14">
      <section
        role="region"
        aria-label={t('Featured marketplace highlights')}
        aria-roledescription={t('carousel')}
        className="relative isolate mt-4 min-h-[390px] overflow-hidden rounded-[2rem] bg-[#26332B] sm:min-h-[460px] lg:min-h-[520px]"
      >
        <div
          className="absolute inset-0 z-0 flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeHeroSlide * 100}%)` }}
        >
          {heroSlides.map((slide, index) => (
            <div
              key={slide.title}
              role="group"
              aria-roledescription={t('slide')}
              aria-label={`${index + 1} ${t('of')} ${heroSlides.length}`}
              aria-hidden={index !== activeHeroSlide}
              className="relative flex h-full min-h-[390px] w-full shrink-0 items-end sm:min-h-[460px] lg:min-h-[520px]"
            >
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${isKhmer ? 'from-[#101d16]/95 via-[#101d16]/65 to-[#101d16]/30' : 'from-[#15251c]/90 via-[#15251c]/45 to-[#15251c]/10'}`} />
              <div className={`absolute inset-0 bg-gradient-to-r ${isKhmer ? 'from-[#101d16]/65 via-[#101d16]/25 to-transparent' : 'from-[#15251c]/55 via-[#15251c]/15 to-transparent'}`} />
              <div className="relative max-w-2xl p-6 pb-8 text-white sm:p-10 sm:pb-12 lg:p-14">
                <h1 className={`max-w-xl font-heading font-bold ${
                  isKhmer
                    ? 'text-3xl leading-[1.55] tracking-normal sm:text-4xl lg:text-5xl'
                    : 'text-4xl leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl'
                }`}>
                  {t(slide.title)}
                  <br />
                  <span className="text-[#D7E8C9]">{t(slide.accent)}</span>
                </h1>
                <p className={`mt-5 max-w-md text-white/95 ${
                  isKhmer ? 'text-base leading-[1.9] sm:text-lg' : 'text-sm leading-relaxed sm:text-base'
                }`}>
                  {t(slide.description)}
                </p>
                <button
                  onClick={() => scrollTo(slide.target)}
                  tabIndex={index === activeHeroSlide ? 0 : -1}
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-xl bg-[#F7F8F2] px-5 py-3.5 text-sm font-bold text-[#26332B] shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-white sm:px-6 sm:text-base"
                >
                  {t(slide.action)}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-[#15251c]/35 px-2 py-1 backdrop-blur-sm">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActiveHeroSlide(index)}
              aria-label={`${t('Go to slide')} ${index + 1}`}
              aria-pressed={index === activeHeroSlide}
              className="flex h-6 items-center justify-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  index === activeHeroSlide ? 'w-6 bg-white' : 'w-2 bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      </section>

      <section id="community-shops" aria-label="Local partner shops" className="scroll-mt-24 py-8 sm:py-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className={`mt-1 font-bold text-[#26332B] ${
              isKhmer ? 'font-sans text-2xl leading-[1.65]' : 'font-heading text-xl sm:text-2xl'
            }`}>
              {t('Meet our community')}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 pb-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {activeBrands
            .filter((brand) => brand.id !== 'brand-zero-waste-center-phnom-penh')
            .map((brand) => (
            <button
              key={brand.id}
              onClick={() => setActiveShopModal(brand)}
              className="group min-w-0 overflow-hidden rounded-2xl border border-[#DCE4DB] bg-white text-left transition-all hover:-translate-y-0.5 hover:border-[#A8C5A0] hover:shadow-sm"
            >
              <span className="shop-logo-surface block aspect-[3/2] overflow-hidden bg-[#F7F8F2]">
                {brand.logoImage ? (
                  <img
                    src={brand.logoImage}
                    alt={`${brand.name} logo`}
                    className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105 sm:p-5"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-6xl">{brand.logo}</span>
                )}
              </span>
              <span className="block p-3 sm:p-4">
                <span className={`mb-2 inline-flex max-w-full rounded-md bg-[#EDF4EB] font-semibold leading-tight text-[#286B4A] ${
                  isKhmer ? 'px-2.5 py-1 text-xs' : 'px-2 py-1 text-[10px]'
                }`}>
                  {t(brand.category)}
                </span>
                <span className="block min-h-10 line-clamp-2 text-sm font-bold leading-snug text-[#26332B]">
                  {brand.name}
                </span>
                {brand.status === 'active' && (
                  <span className="mt-1 block">
                    <VerifiedBadge compact />
                  </span>
                )}
                <span className="mt-1 block truncate text-[11px] text-[#718078]">{brand.district}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="home-products" className="scroll-mt-24 space-y-4 py-9 sm:py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {activeBrandCollection && (
              <p className={`font-semibold uppercase text-[#718078] ${sectionEyebrowClass}`}>
                {t('From')} {activeBrandCollection.name}
              </p>
            )}
            <h2 className={`mt-1 font-bold text-[#26332B] ${
              isKhmer ? 'font-sans text-2xl leading-[1.65]' : 'font-heading text-xl sm:text-2xl'
            }`}>
              {selectedCategory !== 'All' ? t(selectedCategory) : searchQuery ? t('Search results') : t('Our top picks')}
            </h2>
            <p className={`mt-1 text-[#718078] ${isKhmer ? 'text-sm leading-relaxed' : 'text-xs'}`}>
              {homeProducts.length} {t('products')}
            </p>
          </div>
        </div>

        {homeProducts.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {homeProducts.map((product) => {
              const isFavorite = user.favoriteProductIds.includes(product.id);
              const initialProductImage = INITIAL_PRODUCTS.find((initialProduct) => initialProduct.id === product.id)?.image;
              const resolvedInitialProductImage = initialProductImage
                ? resolveAppImage(initialProductImage)
                : undefined;
              const brand = activeBrands.find((activeBrand) => activeBrand.id === product.brandId);
              const { rating, count } = getProductRating(product, productReviews);
              return (
                <article key={product.id} className="overflow-hidden rounded-2xl border border-[#DCE4DB] bg-white">
                  <div className="relative aspect-square overflow-hidden bg-[#F7F8F2]">
                    <button
                      onClick={() => setActiveProductModal(product)}
                      className="h-full w-full"
                      aria-label={`View ${product.name} details`}
                    >
                      <img
                        src={resolveAppImage(product.image)}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={(event) => {
                          const image = event.currentTarget;
                          if (resolvedInitialProductImage && image.getAttribute('src') !== resolvedInitialProductImage) {
                            image.src = resolvedInitialProductImage;
                          } else {
                            image.removeAttribute('src');
                          }
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </button>
                    <button
                      onClick={() => toggleFavoriteProduct(product.id)}
                      title={isFavorite ? 'Remove favorite' : 'Add favorite'}
                      aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
                      className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${
                        isFavorite ? 'bg-white text-[#D9534F]' : 'bg-white/90 text-[#718078]'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <span className={`absolute bottom-2 left-2 hidden rounded bg-white/95 font-semibold text-[#286B4A] sm:block ${
                      isKhmer ? 'px-2.5 py-1 text-xs leading-[1.7]' : 'px-2 py-0.5 text-[10px]'
                    }`}>
                      {t(product.category)}
                    </span>
                  </div>
                  <div className="p-3 sm:p-4">
                    <button
                      onClick={() => onSelectShop(product.brandId)}
                      className="mb-1 flex w-full items-center gap-1 truncate text-left text-[10px] font-medium text-[#718078] hover:text-[#286B4A]"
                    >
                      {product.brandName}
                      {brand?.status === 'active' && <VerifiedBadge compact />}
                    </button>
                    <button
                      onClick={() => setActiveProductModal(product)}
                      className="line-clamp-2 min-h-9 text-left text-xs font-semibold leading-snug text-[#26332B] hover:text-[#286B4A] sm:text-sm"
                    >
                      {product.name}
                    </button>
                    <div className="mt-1.5">
                      <StarRating rating={rating} count={count} />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DCE4DB] pt-3">
                      <span className="font-heading text-sm font-bold text-[#286B4A]">${product.price.toFixed(2)}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setActiveProductModal(product)}
                          className={`rounded-lg px-2 py-1.5 font-semibold text-[#286B4A] hover:bg-[#EDF4EB] ${
                            isKhmer ? 'text-xs leading-[1.7]' : 'text-[11px]'
                          }`}
                        >
                          {t('Details')}
                        </button>
                        <button
                          disabled={!product.inStock}
                          onClick={() => addToCart(product, 1)}
                          title={product.inStock ? 'Add to bag' : 'Out of stock'}
                          aria-label={product.inStock ? `Add ${product.name} to bag` : 'Out of stock'}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#286B4A] text-white transition-colors hover:bg-[#1F543A] disabled:cursor-not-allowed disabled:bg-[#DCE4DB]"
                        >
                          <ShoppingBag className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3 rounded-2xl border border-[#DCE4DB] bg-white p-8 text-center text-sm text-[#718078]">
            <Store className="mx-auto h-10 w-10 text-[#A8C5A0]" />
            <p>No products match these filters. Try another search or category.</p>
            <button onClick={onResetFilters} className="font-semibold text-[#286B4A] hover:underline">
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-[#EDF4EB] p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className={`font-semibold uppercase text-[#286B4A] ${sectionEyebrowClass}`}>{t('From Phnom Penh, with care')}</p>
            <h2 className={`mt-2 max-w-xl font-bold text-[#26332B] ${
              isKhmer ? 'font-sans text-2xl leading-[1.7]' : 'font-heading text-xl sm:text-2xl'
            }`}>
              {t('Every purchase supports a more sustainable local community.')}
            </h2>
          </div>
          <button
            onClick={() => setCustomerTab('map')}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#286B4A] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#1F543A] ${
              isKhmer ? 'text-base leading-[1.7]' : 'text-sm'
            }`}
          >
            {t('Explore local shops')} <MapPin className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#DCE4DB] bg-white px-6 py-7 text-center sm:px-10 sm:py-9">
        <h2 className={`font-heading text-xl font-bold text-[#26332B] sm:text-2xl ${
          isKhmer ? 'leading-[1.65]' : ''
        }`}>
          {t('About ecocommune')}
        </h2>
        <p className={`mx-auto mt-3 max-w-2xl text-[#718078] ${
          isKhmer ? 'text-base leading-[1.9]' : 'text-sm leading-relaxed sm:text-base'
        }`}>
          {t('We connect Phnom Penh shoppers with local businesses offering more sustainable products, making responsible shopping easier to discover.')}
        </p>
        <button
          onClick={() => setCustomerTab('about')}
          className="mt-5 inline-flex items-center justify-center rounded-xl border border-[#286B4A] px-5 py-3 text-sm font-semibold text-[#286B4A] transition-colors hover:bg-[#EDF4EB]"
        >
          {t('Learn about us')}
        </button>
      </section>

    </div>
  );
};

export const MarketplacePage: React.FC = () => {
  const {
    products,
    brands,
    productReviews,
    selectedCategory,
    setSelectedCategory,
    brandCollectionId,
    setBrandCollectionId,
    searchQuery,
    setSearchQuery
  } = useApp();

  const activeBrands = brands.filter((brand) => brand.status !== 'deactivated');
  const activeBrandCollection = activeBrands.find((brand) => brand.id === brandCollectionId);
  const filteredProducts = products.filter((product) => {
    if (brandCollectionId && product.brandId !== brandCollectionId) return false;
    if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchesProduct = product.name.toLowerCase().includes(query);
      const matchesBrand = product.brandName.toLowerCase().includes(query);
      const matchesDescription = product.description.toLowerCase().includes(query);
      const matchesCategory = product.category.toLowerCase().includes(query);
      if (!matchesProduct && !matchesBrand && !matchesDescription && !matchesCategory) return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort(
    (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
  );

  const handleSelectShop = (brandId: string) => {
    if (brandCollectionId === brandId) {
      setBrandCollectionId(null);
    } else {
      setBrandCollectionId(brandId);
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setBrandCollectionId(null);
    setSearchQuery('');
  };

  return (
    <EditorialHome
      activeBrands={activeBrands}
      activeBrandCollection={activeBrandCollection}
      sortedProducts={sortedProducts}
      productReviews={productReviews}
      selectedCategory={selectedCategory}
      onSelectShop={handleSelectShop}
      onResetFilters={resetFilters}
    />
  );
};
