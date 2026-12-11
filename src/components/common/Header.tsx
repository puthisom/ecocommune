import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, MapPin, User, Store, Sparkles, LogIn, Moon, Sun } from 'lucide-react';
import { CustomerTab } from '../../types';
import { translate } from '../../lib/i18n';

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
    setActiveShopModal,
    theme,
    setTheme,
    language,
    setLanguage,
    authSession,
    openLoginPage
  } = useApp();

  const handleNavClick = (tab: CustomerTab) => {
    setActiveShopModal(null);
    setViewRole('customer');
    setCustomerTab(tab);
  };
  const t = (text: string) => translate(language, text);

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
          className="group flex min-w-0 flex-1 items-center gap-2.5 text-left focus:outline-none sm:gap-3 lg:flex-initial max-[359px]:gap-1.5"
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
              {t('Marketplace')}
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
              {t('Shop Map')}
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
              {t('Profile & Rewards')}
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
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-lg p-2 text-[#26332B] transition-colors hover:bg-[#F7F8F2]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          {viewRole === 'customer' && (
            <>
              <button
                onClick={() => setLanguage(language === 'en' ? 'km' : 'en')}
                className="rounded-lg border border-[#DCE4DB] px-2.5 py-1.5 text-xs font-semibold text-[#26332B] transition-colors hover:bg-[#F7F8F2]"
                aria-label={language === 'en' ? 'Switch to Khmer' : 'Switch to English'}
                title={language === 'en' ? 'Switch to Khmer' : 'Switch to English'}
              >
                {language === 'en' ? 'ខ្មែរ' : 'EN'}
              </button>
            </>
          )}

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-[#26332B] hover:text-[#286B4A] hover:bg-[#F7F8F2] rounded-lg transition-colors"
            title={t('Shopping Bag')}
            aria-label={t('Shopping Bag')}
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
              setActiveShopModal(null);
              setViewRole('customer');
              setProfileSubTab('rewards');
              setCustomerTab('profile');
            }}
            className="hidden items-center gap-2 rounded-lg p-1.5 text-left transition-colors hover:bg-[#F7F8F2] sm:flex"
            title={t('Profile & Rewards')}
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
                {authSession.isAuthenticated ? (authSession.displayName || user.name).split(' ')[0] : t('Guest')}
              </span>
              <span className="text-[11px] font-semibold text-[#286B4A] tabular-nums block">
                {user.pointsBalance} {language === 'km' ? 'ពិន្ទុ' : 'pts'}
              </span>
            </div>
          </button>

          {/* Sign In Action */}
          {!authSession.isAuthenticated && (
            <button
              onClick={openLoginPage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#286B4A] hover:bg-[#1F543A] text-white text-xs font-semibold transition-colors shrink-0"
              title="Sign In"
            >
              <LogIn className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">{t('Sign In')}</span>
            </button>
          )}
        </div>
      </div>

    </header>
  );
};
