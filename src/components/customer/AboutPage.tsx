import React from 'react';
import { Eye, MapPin, Target } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { translate } from '../../lib/i18n';
import aboutImage from '../../assets/images/hero_sustainable_cambodia_1794475237727.jpg';

const team = [
  {
    name: 'Puthisom Sear',
    role: 'Founder',
    image: '/assets/puthisom-sear.png'
  },
  {
    name: 'Theanaraksa Srorn',
    role: 'Co-Founder',
    image: '/assets/theanaraksa-srorn.png'
  },
  {
    name: 'Sokseyha Kruy',
    role: 'Technical Lead',
    image: '/assets/sokseyha-kruy.png'
  }
];

export const AboutPage: React.FC = () => {
  const { language } = useApp();
  const t = (text: string) => translate(language, text);
  const isKhmer = language === 'km';
  const bodyClass = isKhmer ? 'text-base leading-[1.9]' : 'text-sm leading-relaxed sm:text-base';
  const headingClass = isKhmer ? 'leading-[1.65]' : '';

  return (
    <div className="container mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8">
      <section className="space-y-5 py-5 sm:space-y-7 sm:py-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-[#26332B] text-white lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-11 lg:px-12">
            <h1 className={`mt-3 font-heading text-3xl font-bold text-white sm:text-4xl ${headingClass}`}>
              {t('About us')}
            </h1>
            <p className={`mt-4 max-w-2xl text-white/85 ${bodyClass}`}>
              {t('We are a digital marketplace designed to connect consumers with sustainable local businesses in Phnom Penh, Cambodia. Our platform makes it easier for people to discover, explore, and shop for products that support more responsible consumption.')}
            </p>
            <p className={`mt-3 max-w-2xl text-white/85 ${bodyClass}`}>
              {t('We bring sustainable products and local businesses together in one convenient place, making sustainable shopping more accessible, transparent, and convenient.')}
            </p>
          </div>
          <div className="relative min-h-56 overflow-hidden sm:min-h-72 lg:min-h-full">
            <img
              src={aboutImage}
              alt={t('Sustainable products available from a local Cambodian business')}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#15251c]/75 via-[#15251c]/10 to-transparent lg:bg-gradient-to-r lg:from-[#26332B]/35 lg:to-transparent" />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#286B4A] shadow-lg sm:bottom-6 sm:left-6 sm:text-sm">
              <MapPin aria-hidden="true" className="h-4 w-4" />
              {t('Phnom Penh, Cambodia')}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="group relative overflow-hidden rounded-3xl border border-[#DCE4DB] bg-white p-6 transition-transform hover:-translate-y-1 sm:p-8">
            <div className="absolute -right-7 -top-8 h-28 w-28 rounded-full bg-[#EDF4EB]" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#286B4A] text-white shadow-sm">
                <Target aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className={`mt-5 font-heading text-xl font-bold text-[#26332B] sm:text-2xl ${headingClass}`}>
                {t('Our Mission')}
              </h2>
              <p className={`mt-3 max-w-xl text-[#718078] ${bodyClass}`}>
                {t('To encourage sustainable consumption by connecting consumers with local businesses that offer more environmentally responsible products.')}
              </p>
            </div>
          </article>
          <article className="group relative overflow-hidden rounded-3xl border border-[#C9DCC6] bg-[#EDF4EB] p-6 transition-transform hover:-translate-y-1 sm:p-8">
            <div className="absolute -right-7 -top-8 h-28 w-28 rounded-full bg-white/70" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#286B4A] shadow-sm">
                <Eye aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className={`mt-5 font-heading text-xl font-bold text-[#26332B] sm:text-2xl ${headingClass}`}>
                {t('Our Vision')}
              </h2>
              <p className={`mt-3 max-w-xl text-[#718078] ${bodyClass}`}>
                {t('To build a community where sustainable choices become part of everyday life and local businesses are empowered to contribute to a greener future.')}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="py-2 sm:py-4">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718078]">{t('What We Do')}</p>
          <h2 className={`mt-2 font-heading text-2xl font-bold text-[#26332B] sm:text-3xl ${headingClass}`}>
            {t('Better discovery. Stronger local connections.')}
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Discover Sustainable Products', 'Explore products from local businesses that meet our sustainability criteria.'],
            ['Connect with Local Businesses', 'Support Cambodian entrepreneurs committed to more responsible practices.'],
            ['Find Sustainable Shops', 'Use our shop map to explore participating sustainable businesses.'],
            ['Encourage Better Choices', 'Make it easier to learn about products and choose more responsibly.']
          ].map(([title, description], index) => (
            <article key={title} className="rounded-2xl border border-[#DCE4DB] bg-white p-5 sm:p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF4EB] text-sm font-bold text-[#286B4A]">
                {index + 1}
              </span>
              <h3 className={`mt-4 font-heading text-base font-bold text-[#26332B] ${headingClass}`}>{t(title)}</h3>
              <p className={`mt-2 text-[#718078] ${isKhmer ? 'text-sm leading-[1.9]' : 'text-sm leading-relaxed'}`}>
                {t(description)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#286B4A]">{t('Meet Our Team')}</p>
          <h2 className={`mt-2 font-heading text-2xl font-bold text-[#26332B] sm:text-3xl ${headingClass}`}>
            {t('Building greener communities together')}
          </h2>
          <p className={`mt-4 text-[#718078] ${bodyClass}`}>
            {t('ecocommune was founded by passionate students who share an interest in sustainability, digital innovation, and supporting local businesses in Cambodia. Together, we aim to use technology to make sustainable shopping more accessible and encourage positive changes in our communities.')}
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-3 sm:gap-6">
          {team.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-2xl border border-[#DCE4DB] bg-white">
              <div className="aspect-[4/5] overflow-hidden bg-[#F7F8F2]">
                <img src={member.image} alt={member.name} className="h-full w-full object-cover object-top" />
              </div>
              <div className="p-4 text-center sm:p-5">
                <h3 className={`font-heading text-base font-bold text-[#26332B] ${headingClass}`}>{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#286B4A]">{t(member.role)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] bg-[#EDF4EB] px-6 py-8 text-center sm:px-10 sm:py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#286B4A]">{t('Our Commitment')}</p>
        <p className={`mx-auto mt-4 max-w-3xl text-[#718078] ${bodyClass}`}>
          {t('We believe sustainability should be more than just a label. That is why ecocommune focuses on reviewing individual products based on their materials, packaging, reusability, and other relevant sustainability characteristics.')}
        </p>
      </section>
    </div>
  );
};
