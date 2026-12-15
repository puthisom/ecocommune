import React from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Heart, ShieldCheck, RefreshCw, Mail, Phone, LogOut } from 'lucide-react';
import { translate } from '../../lib/i18n';

export const Footer: React.FC = () => {
  const {
    customerTab,
    viewRole,
    setCustomerTab,
    setProfileSubTab,
    setViewRole,
    setSelectedCategory,
    setBrandCollectionId,
    setActiveShopModal,
    language,
    authSession,
    logout
  } = useApp();
  const t = (text: string) => translate(language, text);
  const isMarketplace = viewRole === 'customer' && customerTab === 'marketplace';

  return (
    <footer
      className={`border-t border-[#DCE4DB] bg-[#FFFFFF] text-xs text-[#718078] ${
        isMarketplace ? 'mt-2 sm:mt-8 lg:mt-16' : 'mt-16'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/Minimalist_Eco_Leaf_Monogram_9945f68d.png"
                alt="ecocommune Logo"
                className="w-8 h-8 rounded-lg object-cover shadow-xs bg-[#F7F8F2] border border-[#DCE4DB]"
              />
              <span className="text-lg font-bold text-[#26332B] font-heading">
                ecocommune
              </span>
            </div>
            <p className="text-xs text-[#718078] leading-relaxed max-w-sm">
              {t('ecocommune is a digital marketplace connecting environmentally conscious consumers with local sustainable businesses across Cambodia. Discover zero-waste refill shops, plastic-free essentials, and earn points with every mindful purchase.')}
            </p>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-[#286B4A] font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#286B4A]" />
              <span>{t('Phnom Penh, Kingdom of Cambodia')}</span>
            </div>
          </div>

          {/* Customer Navigation */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#26332B] font-heading">
              {t('Platform')}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setSelectedCategory('All');
                    setBrandCollectionId(null);
                    setCustomerTab('marketplace');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Sustainable Marketplace')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setCustomerTab('map');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Physical Shop Map')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setCustomerTab('about');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('About ecocommune')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setProfileSubTab('rewards');
                    setCustomerTab('profile');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Rewards Program')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setProfileSubTab('orders');
                    setCustomerTab('profile');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('My Account & Orders')}
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#26332B] font-heading">
              {t('Categories')}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setSelectedCategory('Reusable Products');
                    setCustomerTab('marketplace');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Reusable Products')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setSelectedCategory('Refill Products');
                    setCustomerTab('marketplace');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Refill Grocers')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setSelectedCategory('Recycled Products');
                    setCustomerTab('marketplace');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Upcycled Materials')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveShopModal(null);
                    setViewRole('customer');
                    setSelectedCategory('Plastic-Free Alternatives');
                    setCustomerTab('marketplace');
                  }}
                  className="hover:text-[#286B4A] transition-colors"
                >
                  {t('Plastic-Free Alternatives')}
                </button>
              </li>
            </ul>
          </div>

          {/* Portal Switch & Prototype Notes */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#26332B] font-heading">
              {t('Demonstration')}
            </h4>
            <p className="text-[11px] text-[#718078] leading-relaxed">
              {t('Designed as a comprehensive prototype for university capstone & final year project presentation.')}
            </p>
            <div className="pt-2 flex flex-col gap-1.5 text-xs">
              <button
                onClick={() => setViewRole('seller')}
                className="text-left font-semibold text-[#286B4A] hover:underline"
              >
                {t('Access Seller Dashboard →')}
              </button>
              <button
                onClick={() => setViewRole('admin')}
                className="text-left font-semibold text-[#286B4A] hover:underline"
              >
                {t('Access Admin Portal →')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-[#DCE4DB] flex flex-col lg:flex-row items-center justify-between gap-3 text-[11px]">
          <p>© {new Date().getFullYear()} {t('ecocommune Cambodia. All rights reserved.')}</p>
          <p className="flex items-center gap-1 text-[#718078]">
            <span>{t('Crafted for sustainable communities in Phnom Penh')}</span>
          </p>
          {authSession.isAuthenticated && (
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4DB] bg-[#F7F8F2] px-3 py-1.5 font-semibold text-[#26332B] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-[#D9534F]"
              aria-label={t('Sign Out')}
              title={t('Sign Out')}
            >
              <LogOut className="h-3.5 w-3.5" />
              {t('Sign Out')}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};
