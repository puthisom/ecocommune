import hero from './images/hero_sustainable_cambodia_1794475237727.jpg';
import productBambooGoods from './images/product_bamboo_goods_1794475239108.jpg';
import productSteelBottle from './images/product_steel_bottle_1794475240391.jpg';
import refillStation from './images/shop_refill_corner_1794475239956.jpg';

export const APP_IMAGES = {
  hero,
  productBambooGoods,
  productSteelBottle,
  refillStation,
};

const LEGACY_IMAGE_URLS: Record<string, string> = {
  '/src/assets/images/hero_sustainable_cambodia_1794475237727.jpg': hero,
  '/src/assets/images/product_bamboo_goods_1794475239108.jpg':
    productBambooGoods,
  '/src/assets/images/product_steel_bottle_1794475240391.jpg':
    productSteelBottle,
  '/src/assets/images/shop_refill_corner_1794475239956.jpg': refillStation,
};

export const resolveAppImage = (imageUrl: string): string =>
  LEGACY_IMAGE_URLS[imageUrl] ?? imageUrl;
