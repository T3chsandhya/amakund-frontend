import { BRAND_SHORT, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: `FAQs | ${BRAND_SHORT}`,
  description:
    'Answers about ordering Bonda beadwork from Amakund Producer Company Limited — shipping across India, payments, returns, and caring for handcrafted tribal jewellery.',
  path: '/faqs',
});

export default function FaqsLayout({ children }) {
  return children;
}
