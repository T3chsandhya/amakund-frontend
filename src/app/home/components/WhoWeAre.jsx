'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BRAND_SHORT, COLLECTIVE_NAME, HOME_DESCRIPTION_LONG } from '@/lib/seo';
import productService from '@/lib/services/products';
import homeStyles from '../home.module.css';
import mosaicStyles from './whoWeAreMosaic.module.css';

const TILE_SLOTS = ['tileA', 'tileB', 'tileC', 'tileD'];

const resolveImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  return `${baseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
};

function pickRandomCategories(list, count = 4) {
  const eligible = list.filter(
    (c) => c?.is_active !== false && !c?.is_reels && c?.image_url
  );
  const shuffled = [...eligible].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, count);
  while (picked.length < count) {
    picked.push(null);
  }
  return picked;
}

export default function WhoWeAre() {
  const [tiles, setTiles] = useState([]);

  useEffect(() => {
    let mounted = true;
    productService
      .getCategories()
      .then((data) => {
        if (!mounted || !Array.isArray(data)) return;
        setTiles(pickRandomCategories(data, 4));
      })
      .catch(() => {
        if (mounted) setTiles([null, null, null, null]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const hasMosaic = tiles.length > 0;

  const mosaic = useMemo(
    () =>
      TILE_SLOTS.map((slot, index) => ({
        slot,
        category: tiles[index] || null,
      })),
    [tiles]
  );

  return (
    <section className={`${homeStyles.section} ${homeStyles.aboutSection}`}>
      <div className={homeStyles.aboutGrid}>
        <div className={homeStyles.aboutMosaicFrame}>
          {!hasMosaic ? (
            <div className={mosaicStyles.placeholder} aria-hidden="true" />
          ) : (
            <div className={mosaicStyles.mosaic} aria-label="Bonda beadwork categories">
              <div className={mosaicStyles.gridLines} aria-hidden="true">
                <span className={mosaicStyles.lineH1} />
                <span className={mosaicStyles.lineH2} />
                <span className={mosaicStyles.lineV1} />
                <span className={mosaicStyles.lineV2} />
              </div>

              {mosaic.map(({ slot, category }) => {
                const img = category ? resolveImageUrl(category.image_url) : null;
                const href = category?.slug
                  ? `/shop?category=${encodeURIComponent(category.slug)}`
                  : '/shop';
                return (
                  <div
                    key={slot}
                    className={`${mosaicStyles.tile} ${mosaicStyles[slot]}`}
                  >
                    <Link href={href} className={mosaicStyles.tileLink}>
                      {img ? (
                        <img
                          src={img}
                          alt={category?.name ? `${category.name} category` : ''}
                          className={mosaicStyles.tileImg}
                          loading="lazy"
                        />
                      ) : (
                        <span className={mosaicStyles.tileFallback}>
                          {category?.name || 'Shop'}
                        </span>
                      )}
                    </Link>
                  </div>
                );
              })}

              <div className={mosaicStyles.logoWrap}>
                <Image
                  src="/assets/logo.png"
                  alt=""
                  width={120}
                  height={120}
                  className={mosaicStyles.logoImg}
                  unoptimized
                />
              </div>
            </div>
          )}
        </div>

        <div className={homeStyles.aboutContent}>
          <div className={homeStyles.sectionHeader}>
            <h2 className={homeStyles.sectionTitle}>WHO WE ARE</h2>
            <p className={homeStyles.sectionSubtitle}>{COLLECTIVE_NAME}</p>
          </div>

          <p className={homeStyles.aboutText}>{HOME_DESCRIPTION_LONG}</p>
          <p className={homeStyles.aboutText}>
            Based in Khairput, Malkangiri, {BRAND_SHORT} connects indigenous craftsmanship with
            the modern marketplace — online and at our shop on Main Road, in front of Medical.
          </p>

          <div className={homeStyles.aboutActions}>
            <Link href="/shop" className={`${homeStyles.aboutBtn} ${homeStyles.aboutBtnPrimary}`}>
              Shop Now <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
