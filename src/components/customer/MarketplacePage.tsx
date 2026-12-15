import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  Heart,
  MapPin,
  ShoppingBag,
  Sparkles,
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

  const scrollToCommunity = () => {
    document.getElementById('community-shops')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const homeProducts = activeBrandCollection ? sortedProducts : sortedProducts.slice(0, 3);

  return (
    <div className="container mx-auto max-w-7xl px-4 pb-4 sm:px-6 sm:pb-8 lg:px-8 lg:pb-14">
      <section className="relative isolate mt-4 flex min-h-[370px] items-end overflow-hidden rounded-[1.75rem] bg-[#26332B] sm:min-h-[450px] lg:min-h-[520px]">
        <img
          src={APP_IMAGES.hero}
          alt="A view of Cambodia's natural landscape"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#15251c]/85 via-[#15251c]/50 to-transparent" />
        <div className="max-w-2xl p-6 pb-8 text-white sm:p-10 sm:pb-12 lg:p-14">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E6B84A]" />
            {t('Thoughtful finds, from local makers')}
          </span>
          <h1 className="max-w-xl font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {t('Small choices.')}
            <br />
            <span className="text-[#D7E8C9]">{t('A greener everyday.')}</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            {t('Shop planet-friendlier essentials and support the Cambodian businesses building a more sustainable future.')}
          </p>
          <button
            onClick={scrollToCommunity}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#26332B] shadow-lg transition-transform hover:-translate-y-0.5"
          >
            {t('Find Shops')}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="absolute bottom-5 right-5 hidden rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm sm:block">
          {t('Shop local · Live lighter')}
        </div>
      </section>

      <section id="community-shops" aria-label="Local partner shops" className="scroll-mt-24 py-8 sm:py-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#26332B] sm:text-2xl">{t('Meet our community')}</h2>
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
              <span className="block aspect-[3/2] overflow-hidden bg-[#F7F8F2]">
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
                <span className="mb-2 inline-flex max-w-full rounded-md bg-[#EDF4EB] px-2 py-1 text-[10px] font-semibold leading-tight text-[#286B4A]">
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">
                {t('From')} {activeBrandCollection.name}
              </p>
            )}
            <h2 className="mt-1 font-heading text-xl font-bold text-[#26332B] sm:text-2xl">
              {selectedCategory !== 'All' ? t(selectedCategory) : searchQuery ? t('Search results') : t('Our top picks')}
            </h2>
            <p className="mt-1 text-xs text-[#718078]">{homeProducts.length} {t('products')}</p>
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
                    <span className="absolute bottom-2 left-2 hidden rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-[#286B4A] sm:block">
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
                          className="rounded-lg px-2 py-1.5 text-[11px] font-semibold text-[#286B4A] hover:bg-[#EDF4EB]"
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#286B4A]">{t('From Phnom Penh, with care')}</p>
            <h2 className="mt-2 max-w-xl font-heading text-xl font-bold text-[#26332B] sm:text-2xl">
              {t('Every purchase supports a more sustainable local community.')}
            </h2>
          </div>
          <button
            onClick={() => setCustomerTab('map')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#286B4A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F543A]"
          >
            {t('Explore local shops')} <MapPin className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#DCE4DB] bg-white px-6 py-7 text-center sm:px-10 sm:py-9">
        <h2 className="font-heading text-xl font-bold text-[#26332B] sm:text-2xl">
          About ecocommune
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#718078] sm:text-base">
          We connect Phnom Penh shoppers with local businesses offering more sustainable products, making responsible shopping easier to discover.
        </p>
        <button
          onClick={() => setCustomerTab('about')}
          className="mt-5 inline-flex items-center justify-center rounded-xl border border-[#286B4A] px-5 py-3 text-sm font-semibold text-[#286B4A] transition-colors hover:bg-[#EDF4EB]"
        >
          Learn about us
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
