import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, MapPin, User, Store, Sparkles, LogIn, LogOut } from 'lucide-react';
import { CustomerTab } from '../../types';

export const Header: React.FC = () => {
  const {
    viewRole,
    setViewRole,
    customerTab,
    setCustomerTab,
    setProfileSubTab,
    cartItemCount,
    setIsCartOpen,
    user,
    setBrandCollectionId,
    setSelectedCategory,
    authSession,
    logout,
    openLoginPage
  } = useApp();

  const handleNavClick = (tab: CustomerTab) => {
    setViewRole('customer');
    setCustomerTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#DCE4DB] eco-shadow-sm">
      {/* Main Navigation Bar */}
      <div className="container relative mx-auto flex items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:py-3.5 lg:px-8">
        {/* Left: Brand Identity */}
        <button
          onClick={() => {
            setBrandCollectionId(null);
            setSelectedCategory('All');
            handleNavClick('marketplace');
          }}
          className="group flex min-w-0 flex-1 items-center gap-2.5 text-left focus:outline-none sm:gap-3 lg:flex-initial max-sm:absolute max-sm:left-1/2 max-sm:top-1/2 max-sm:w-max max-sm:-translate-x-1/2 max-sm:-translate-y-1/2 max-sm:justify-center max-[359px]:gap-1.5"
        >
          <img
            src="/assets/aistudio/Minimalist_Eco_Leaf_Monogram_9945f68d.png"
            alt="ecocommune Logo"
            className="h-8 w-8 shrink-0 rounded-xl border border-[#DCE4DB] bg-[#F7F8F2] object-cover shadow-xs transition-transform group-hover:scale-105 sm:h-10 sm:w-10 max-[359px]:h-7 max-[359px]:w-7"
          />
          <div className="min-w-0">
            <span className="block truncate font-heading text-base font-bold leading-none tracking-tight text-[#26332B] sm:text-xl max-[359px]:text-sm">
              ecocommune
            </span>
          </div>
        </button>

        {/* Center: Desktop Navigation Links (Visible when in Customer Mode) */}
        {viewRole === 'customer' ? (
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#26332B]">
            <button
              onClick={() => {
                setBrandCollectionId(null);
                setSelectedCategory('All');
                handleNavClick('marketplace');
              }}
              className={`transition-colors pb-0.5 whitespace-nowrap flex items-center gap-1.5 ${
                customerTab === 'marketplace'
                  ? 'text-[#286B4A] font-semibold border-b-2 border-[#286B4A]'
                  : 'text-[#718078] hover:text-[#286B4A]'
              }`}
            >
              <Store className="w-4 h-4 text-[#286B4A]" />
              Marketplace
            </button>
            <button
              onClick={() => handleNavClick('map')}
              className={`transition-colors pb-0.5 whitespace-nowrap flex items-center gap-1.5 ${
                customerTab === 'map'
                  ? 'text-[#286B4A] font-semibold border-b-2 border-[#286B4A]'
                  : 'text-[#718078] hover:text-[#286B4A]'
              }`}
            >
              <MapPin className="w-4 h-4 text-[#286B4A]" />
              Shop Map
            </button>
            <button
              onClick={() => {
                setProfileSubTab('rewards');
                handleNavClick('profile');
              }}
              className={`transition-colors pb-0.5 whitespace-nowrap flex items-center gap-1.5 ${
                customerTab === 'profile'
                  ? 'text-[#286B4A] font-semibold border-b-2 border-[#286B4A]'
                  : 'text-[#718078] hover:text-[#286B4A]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#E6B84A]" />
              Profile & Rewards
            </button>
          </nav>
        ) : (
          <div className="hidden lg:flex items-center gap-2 text-sm text-[#718078]">
            <span className="font-medium text-[#26332B]">
              {viewRole === 'seller' ? 'Seller Management Portal' : 'Platform Administration'}
            </span>
            <span>·</span>
            <span>Sustainable Commerce Network Cambodia</span>
          </div>
        )}

        {/* Right: Cart, Profile */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 sm:ml-0">
          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-[#26332B] hover:text-[#286B4A] hover:bg-[#F7F8F2] rounded-lg transition-colors"
            title="Shopping Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartItemCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#286B4A] text-white text-[11px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Profile & Points Trigger */}
          <button
            onClick={() => {
              setViewRole('customer');
              setProfileSubTab('rewards');
              setCustomerTab('profile');
            }}
            className="hidden items-center gap-2 rounded-lg p-1.5 text-left transition-colors hover:bg-[#F7F8F2] sm:flex"
            title="Profile & Rewards"
          >
            <div className="w-8 h-8 rounded-full bg-[#A8C5A0]/40 text-[#286B4A] flex items-center justify-center font-semibold text-xs border border-[#A8C5A0] overflow-hidden">
              {user.avatar.startsWith('http') || user.avatar.startsWith('data:') ? (
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                user.avatar || <User className="w-4 h-4" />
              )}
            </div>
            <div className="hidden xl:block leading-tight">
              <span className="text-xs font-medium text-[#26332B] block truncate max-w-[90px]">
                {authSession.isAuthenticated ? (authSession.displayName || user.name).split(' ')[0] : 'Guest'}
              </span>
              <span className="text-[11px] font-semibold text-[#286B4A] tabular-nums block">
                {user.pointsBalance} pts
              </span>
            </div>
          </button>

          {/* Sign In / Log Out Action */}
          {authSession.isAuthenticated ? (
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCE4DB] bg-[#F7F8F2] hover:bg-red-50 hover:border-red-200 hover:text-[#D9534F] text-[#26332B] text-xs font-semibold transition-colors shrink-0"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline whitespace-nowrap">Sign Out</span>
            </button>
          ) : (
            <button
              onClick={openLoginPage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#286B4A] hover:bg-[#1F543A] text-white text-xs font-semibold transition-colors shrink-0"
              title="Sign In"
            >
              <LogIn className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">Sign In</span>
            </button>
          )}
        </div>
      </div>

    </header>
  );
};
