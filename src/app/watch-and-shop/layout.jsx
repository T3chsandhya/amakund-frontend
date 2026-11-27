import { notFound } from 'next/navigation';
import { FEATURES } from '@/lib/features';
import { BRAND_SHORT, COLLECTIVE_NAME, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: `Watch & Shop | ${BRAND_SHORT}`,
  description:
    `Watch short videos of ${COLLECTIVE_NAME} beadwork and shop handcrafted tribal jewellery instantly.`,
  path: '/watch-and-shop',
});

export default function WatchAndShopLayout({ children }) {
  if (!FEATURES.watchAndShop) notFound();
  return children;
}
