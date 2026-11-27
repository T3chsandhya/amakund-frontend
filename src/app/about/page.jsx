import Image from 'next/image';
import styles from './about.module.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import PageHeroBanner from '@/components/PageHeroBanner/PageHeroBanner';
import { HandHeart, Leaf, Sparkles, Users } from 'lucide-react';
import WhyChooseUs from '@/app/home/components/WhyChooseUs';
import {
  BRAND,
  BRAND_SHORT,
  COLLECTIVE_NAME,
  HOME_DESCRIPTION_LONG,
  pageMetadata,
} from '@/lib/seo';

export const metadata = pageMetadata({
  title: `About Us | ${COLLECTIVE_NAME} – ${BRAND_SHORT}`,
  description:
    'Learn about Amakund Producer Company Limited and Bonda Beadworks Collective — authentic Bonda tribal beadwork handcrafted in Malkangiri, Odisha.',
  path: '/about',
});

const WHY_POINTS = [
  {
    icon: Sparkles,
    title: 'Authentic Craft',
    desc: 'Traditional Bonda techniques passed down through generations, adapted for contemporary wear.',
  },
  {
    icon: Users,
    title: 'Artisan-Led',
    desc: 'Every piece is made by skilled tribal artisans — fair work that strengthens rural communities.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Impact',
    desc: 'Purchases preserve indigenous art forms and support livelihoods in Malkangiri.',
  },
  {
    icon: HandHeart,
    title: 'Direct to You',
    desc: 'We connect heritage craftsmanship from Odisha to customers across India and beyond.',
  },
];

const WHY_STATS = [
  { value: '100%', label: 'Handcrafted' },
  { value: 'Bonda', label: 'Tribal heritage' },
  { value: '764046', label: 'Malkangiri, Odisha' },
];

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <Header />
      <PageHeroBanner
        variant="simple"
        title={`About ${BRAND_SHORT}`}
        subtitle={`${COLLECTIVE_NAME} — crafted by tradition, worn by the world.`}
      />

      <main className={styles.main}>
        <section className={styles.storySection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>OUR STORY</h2>
            <p className={styles.sectionSubtitle}>Preserving heritage through beadwork</p>
          </div>

          <div className={styles.storyContent}>
            <div className={styles.storyMedia}>
              <Image
                src="/assets/logo.png"
                alt={`${BRAND} logo`}
                width={512}
                height={512}
                sizes="(max-width: 900px) 80vw, 280px"
                className={styles.storyImage}
                unoptimized
              />
            </div>
            <div className={styles.storyText}>
              <p className={styles.paragraph}>{HOME_DESCRIPTION_LONG}</p>
              <p className={styles.paragraph}>
                {BRAND} is based at Main Road, Khairput, Malkangiri, Odisha — visit us in person
                or shop online for unique, high-quality creations from the Bonda community.
              </p>
            </div>
          </div>
        </section>

        <div className={styles.valuesWrap}>
          <WhyChooseUs title="OUR VALUES" subtitle="What we stand for" />
        </div>

        <section className={styles.whySection}>
          <div className={styles.whyCard}>
            <div className={styles.whyIntro}>
              <h2 className={styles.whyTitle}>WHY {BRAND_SHORT.toUpperCase()}</h2>
              <p className={styles.whySubtitle}>{COLLECTIVE_NAME}</p>
              <p className={styles.whyLead}>
                When you choose our beadwork, you carry a story — of identity, resilience, and
                artistry from one of India&apos;s distinct tribal traditions.
              </p>
              <ul className={styles.whyStats}>
                {WHY_STATS.map((stat) => (
                  <li key={stat.label} className={styles.whyStat}>
                    <strong className={styles.whyStatValue}>{stat.value}</strong>
                    <span className={styles.whyStatLabel}>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className={styles.whyGrid}>
              {WHY_POINTS.map(({ icon: Icon, title, desc }) => (
                <li key={title} className={styles.whyItem}>
                  <span className={styles.whyIcon}>
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className={styles.whyItemTitle}>{title}</h3>
                  <p className={styles.whyItemDesc}>{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
