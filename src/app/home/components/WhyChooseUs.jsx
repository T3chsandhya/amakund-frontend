import Image from 'next/image';
import { BRAND_SHORT, COLLECTIVE_NAME } from '@/lib/seo';
import styles from '../home.module.css';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Heritage',
    desc: 'Every piece reflects Bonda tribal identity and generations of traditional beadwork artistry.',
    icon: '/images/trust/heritage.png',
  },
  {
    num: '02',
    title: 'Artisans',
    desc: 'Handcrafted by skilled indigenous artisans using authentic techniques from Malkangiri, Odisha.',
    icon: '/images/trust/artisans.png',
  },
  {
    num: '03',
    title: 'Livelihoods',
    desc: 'Your purchase supports sustainable rural livelihoods and helps preserve tribal art forms.',
    icon: '/images/trust/livelihoods.png',
  },
  {
    num: '04',
    title: 'Uniqueness',
    desc: 'Distinct, high-quality creations — crafted by tradition and made to be worn and cherished worldwide.',
    icon: '/images/trust/uniqueness.png',
  },
];

export default function WhyChooseUs({
  title = `WHY ${BRAND_SHORT.toUpperCase()}`,
  subtitle = COLLECTIVE_NAME,
}) {
  return (
    <section className={`${styles.section} ${styles.featuresSection}`}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionSubtitle}>{subtitle}</p>
      </div>

      <ul className={styles.principlesList}>
        {PRINCIPLES.map((item) => (
          <li key={item.num} className={styles.principleItem}>
            <span className={styles.principleNum} aria-hidden="true">
              {item.num}
            </span>
            <div className={styles.principleIcon}>
              <Image src={item.icon} alt="" width={400} height={400} sizes="(max-width: 768px) 96px, 140px" />
            </div>
            <h3 className={styles.principleTitle}>{item.title}</h3>
            <p className={styles.principleDesc}>{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
