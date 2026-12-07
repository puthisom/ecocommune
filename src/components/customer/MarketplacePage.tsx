import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  ArrowUpDown,
  Heart,
  Leaf,
  MapPin,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  SlidersHorizontal
} from 'lucide-react';
import { Brand, Product, ProductCategory } from '../../types';
import { INITIAL_PRODUCTS } from '../../data/mockData';
import heroImage from '../../assets/images/hero_sustainable_cambodia_1794475237727.jpg';
import { VerifiedBadge } from '../common/VerifiedBadge';
import { StarRating } from '../common/StarRating';
import { getProductRating } from '../../lib/productReviews';
import { ProductReview } from '../../types';

interface EditorialHomeProps {
  activeBrands: Brand[];
  activeBrandCollection?: Brand;
  sortedProducts: Product[];
  productReviews: ProductReview[];
  selectedCategory: ProductCategory | 'All';
  verifiedBusinessesOnly: boolean;
  categoryCards: {
    name: ProductCategory | 'All';
    label: string;
    icon: React.ReactNode;
    count: number;
  }[];
  onSelectCategory: (category: ProductCategory | 'All') => void;
  onToggleVerifiedBusinesses: () => void;
  onSelectShop: (brandId: string) => void;
  onResetFilters: () => void;
}

const EditorialHome: React.FC<EditorialHomeProps> = ({
  activeBrands,
  activeBrandCollection,
  sortedProducts,
  productReviews,
  selectedCategory,
  verifiedBusinessesOnly,
  categoryCards,
  onSelectCategory,
  onToggleVerifiedBusinesses,
  onSelectShop,
  onResetFilters
}) => {
  const {
    searchQuery,
    sortBy,
    setSortBy,
    setActiveProductModal,
    setActiveShopModal,
    setCustomerTab,
    addToCart,
    user,
    toggleFavoriteProduct
  } = useApp();

  const imageForCategory = (category: ProductCategory | 'All') =>
    category === 'All'
      ? sortedProducts[0]?.image || heroImage
      : sortedProducts.find((product) => product.category === category)?.image
        || INITIAL_PRODUCTS.find((product) => product.category === category)?.image
        || heroImage;

  const scrollToProducts = () => {
    document.getElementById('home-products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 pb-4 sm:px-6 sm:pb-8 lg:px-8 lg:pb-14">
      <div className="flex items-center gap-3 border-b border-[#DCE4DB] py-3">
        <nav aria-label="Shop categories" className="hide-scrollbar flex min-w-0 flex-1 items-center gap-5 overflow-x-auto text-sm">
          {categoryCards.map((category) => (
            <button
              key={category.name}
              onClick={() => {
                onSelectCategory(category.name);
                scrollToProducts();
              }}
              className={`shrink-0 border-b-2 py-2 font-medium transition-colors ${
                selectedCategory === category.name
                  ? 'border-[#286B4A] text-[#286B4A]'
                  : 'border-transparent text-[#718078] hover:text-[#26332B]'
              }`}
            >
              {category.name === 'All' ? 'Discover' : category.label}
            </button>
          ))}
        </nav>
      </div>

      <section className="relative isolate mt-4 flex min-h-[370px] items-end overflow-hidden rounded-[1.75rem] bg-[#26332B] sm:min-h-[450px] lg:min-h-[520px]">
        <img
          src={heroImage}
          alt="A view of Cambodia's natural landscape"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#15251c]/85 via-[#15251c]/50 to-transparent" />
        <div className="max-w-2xl p-6 pb-8 text-white sm:p-10 sm:pb-12 lg:p-14">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E6B84A]" />
            Thoughtful finds, from local makers
          </span>
          <h1 className="max-w-xl font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Small choices.
            <br />
            <span className="text-[#D7E8C9]">A greener everyday.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            Shop planet-friendlier essentials and support the Cambodian businesses building a more sustainable future.
          </p>
          <button
            onClick={scrollToProducts}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#26332B] shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Explore the collection
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="absolute bottom-5 right-5 hidden rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm sm:block">
          Shop local · Live lighter
        </div>
      </section>

      <section aria-label="Local partner shops" className="py-8 sm:py-10">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">Good things grow locally</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#26332B] sm:text-2xl">Meet our community</h2>
          </div>
        </div>
        <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
          {activeBrands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => setActiveShopModal(brand)}
              className="flex min-w-[145px] items-center gap-3 rounded-2xl border border-[#DCE4DB] bg-white px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#A8C5A0] hover:shadow-sm sm:min-w-[190px]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF4EB] p-1 text-2xl">
                {brand.logoImage ? (
                  <img src={brand.logoImage} alt={`${brand.name} logo`} className="h-full w-full object-contain" />
                ) : (
                  brand.logo
                )}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1">
                  <span className="block truncate text-xs font-bold text-[#26332B]">{brand.name}</span>
                  {brand.status === 'active' && <VerifiedBadge compact />}
                </span>
                <span className="mt-1 block truncate text-[10px] text-[#718078]">{brand.district}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4 py-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">Find your next favorite</p>
          <h2 className="mt-1 font-heading text-xl font-bold text-[#26332B] sm:text-2xl">Shop by category</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {categoryCards.filter((category) => category.name !== 'All').map((category) => (
            <button
              key={category.name}
              onClick={() => {
                onSelectCategory(category.name);
                scrollToProducts();
              }}
              className="group relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-[#26332B] text-left sm:aspect-[3/4] lg:aspect-[4/3]"
            >
              <img
                src={imageForCategory(category.name)}
                alt=""
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 p-2 text-[#286B4A] shadow-sm sm:left-4 sm:top-4">
                {React.cloneElement(category.icon as React.ReactElement<{ className?: string }>, { className: 'h-4 w-4' })}
              </span>
              <span className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <span className="block font-heading text-sm font-bold text-white sm:text-base">{category.label}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-white/80">
                  {category.count} {category.count === 1 ? 'find' : 'finds'} <ArrowRight className="h-3 w-3" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="home-products" className="scroll-mt-24 space-y-4 py-9 sm:py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">
              {activeBrandCollection ? `From ${activeBrandCollection.name}` : 'Better basics, picked for you'}
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#26332B] sm:text-2xl">
              {selectedCategory !== 'All' ? selectedCategory : searchQuery ? 'Search results' : 'Shop all essentials'}
            </h2>
            <p className="mt-1 text-xs text-[#718078]">{sortedProducts.length} products</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#DCE4DB] bg-white p-2.5">
          <span className="inline-flex items-center gap-1.5 px-1 text-[11px] font-semibold text-[#718078]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filter
          </span>
          <label className="flex items-center gap-2 rounded-xl border border-[#DCE4DB] bg-[#F7F8F2] px-3 py-2 text-xs text-[#718078]">
            <Leaf className="h-3.5 w-3.5 text-[#286B4A]" />
            <span className="sr-only">Eco-friendly category</span>
            <select
              value={selectedCategory}
              onChange={(event) => onSelectCategory(event.target.value as ProductCategory | 'All')}
              className="bg-transparent font-medium text-[#26332B] focus:outline-none"
              aria-label="Filter by eco-friendly product type"
            >
              <option value="All">All eco-friendly products</option>
              {categoryCards.filter((category) => category.name !== 'All').map((category) => (
                <option key={category.name} value={category.name}>{category.label}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={onToggleVerifiedBusinesses}
            aria-pressed={verifiedBusinessesOnly}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              verifiedBusinessesOnly
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-[#DCE4DB] bg-[#F7F8F2] text-[#718078] hover:text-[#26332B]'
            }`}
          >
            Verified businesses
          </button>
          <label className="ml-auto flex items-center gap-2 rounded-xl border border-[#DCE4DB] bg-[#F7F8F2] px-3 py-2 text-xs text-[#718078]">
            <ArrowUpDown className="h-3.5 w-3.5" />
            <span>Sort</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as 'recommended' | 'price-asc' | 'price-desc' | 'newest')}
              className="bg-transparent font-medium text-[#26332B] focus:outline-none"
              aria-label="Sort products"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </label>
        </div>

        {sortedProducts.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {sortedProducts.map((product) => {
              const isFavorite = user.favoriteProductIds.includes(product.id);
              const initialProductImage = INITIAL_PRODUCTS.find((initialProduct) => initialProduct.id === product.id)?.image;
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
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={(event) => {
                          const image = event.currentTarget;
                          if (initialProductImage && image.getAttribute('src') !== initialProductImage) {
                            image.src = initialProductImage;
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
                      {product.category}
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
                          Details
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#286B4A]">From Phnom Penh, with care</p>
            <h2 className="mt-2 max-w-xl font-heading text-xl font-bold text-[#26332B] sm:text-2xl">
              Every purchase supports a more sustainable local community.
            </h2>
          </div>
          <button
            onClick={() => setCustomerTab('map')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#286B4A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F543A]"
          >
            Explore local shops <MapPin className="h-4 w-4" />
          </button>
        </div>
      </section>

      <div className="flex justify-center pt-6">
        <button
          onClick={() => setCustomerTab('map')}
          className="inline-flex items-center gap-2 rounded-xl border border-[#286B4A] px-5 py-3 text-sm font-semibold text-[#286B4A] transition-colors hover:bg-[#EDF4EB]"
        >
          Find shops <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export const MarketplacePage: React.FC = () => {
  const [verifiedBusinessesOnly, setVerifiedBusinessesOnly] = useState(false);
  const {
    products,
    brands,
    productReviews,
    selectedCategory,
    setSelectedCategory,
    selectedBrandFilter,
    setSelectedBrandFilter,
    brandCollectionId,
    setBrandCollectionId,
    searchQuery,
    setSearchQuery,
    sortBy
  } = useApp();

  const activeBrands = brands.filter((brand) => brand.status !== 'deactivated');
  const categoryCards: EditorialHomeProps['categoryCards'] = [
    { name: 'All', label: 'All products', icon: <Store className="h-5 w-5" />, count: products.length },
    {
      name: 'Reusable Products',
      label: 'Reusable',
      icon: <RefreshCw className="h-5 w-5" />,
      count: products.filter((product) => product.category === 'Reusable Products').length
    },
    {
      name: 'Recycled Products',
      label: 'Recycled',
      icon: <Leaf className="h-5 w-5" />,
      count: products.filter((product) => product.category === 'Recycled Products').length
    },
    {
      name: 'Plastic-Free Alternatives',
      label: 'Plastic-Free',
      icon: <ShieldCheck className="h-5 w-5" />,
      count: products.filter((product) => product.category === 'Plastic-Free Alternatives').length
    }
  ];

  const activeBrandCollection = activeBrands.find((brand) => brand.id === brandCollectionId);
  const filteredProducts = products.filter((product) => {
    if (verifiedBusinessesOnly && brands.find((brand) => brand.id === product.brandId)?.status !== 'active') return false;
    if (brandCollectionId && product.brandId !== brandCollectionId) return false;
    if (selectedBrandFilter !== 'All' && product.brandId !== selectedBrandFilter) return false;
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

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'newest') return b.id.localeCompare(a.id);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const handleSelectShop = (brandId: string) => {
    if (brandCollectionId === brandId) {
      setBrandCollectionId(null);
    } else {
      setBrandCollectionId(brandId);
      setSelectedBrandFilter('All');
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrandFilter('All');
    setBrandCollectionId(null);
    setSearchQuery('');
    setVerifiedBusinessesOnly(false);
  };

  return (
    <EditorialHome
      activeBrands={activeBrands}
      activeBrandCollection={activeBrandCollection}
      sortedProducts={sortedProducts}
      productReviews={productReviews}
      selectedCategory={selectedCategory}
      verifiedBusinessesOnly={verifiedBusinessesOnly}
      categoryCards={categoryCards}
      onSelectCategory={setSelectedCategory}
      onToggleVerifiedBusinesses={() => setVerifiedBusinessesOnly((current) => !current)}
      onSelectShop={handleSelectShop}
      onResetFilters={resetFilters}
    />
  );
};
