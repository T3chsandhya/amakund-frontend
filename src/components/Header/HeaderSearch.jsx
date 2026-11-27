'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import styles from './header.module.css';

export default function HeaderSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname === '/shop') {
      setSearchQuery(searchParams.get('q') || '');
    } else {
      setSearchQuery('');
    }
    setMobileOpen(false);
  }, [pathname, searchParams]);

  const runSearch = (q) => {
    const trimmed = q.trim();
    if (!trimmed) {
      router.push('/shop');
      return;
    }
    router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    runSearch(searchQuery);
    setMobileOpen(false);
  };

  return (
    <div className={styles.searchWrap}>
      <form className={styles.searchForm} onSubmit={handleSearchSubmit} role="search">
        <Search size={18} strokeWidth={1.75} className={styles.searchFieldIcon} aria-hidden />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search products…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search products"
          autoComplete="off"
        />
      </form>

      <button
        type="button"
        className={styles.searchIconBtn}
        onClick={() => setMobileOpen((open) => !open)}
        aria-label="Search products"
        aria-expanded={mobileOpen}
      >
        <Search size={20} strokeWidth={1.5} />
      </button>

      {mobileOpen ? (
        <div className={styles.mobileSearchPanel}>
          <form className={styles.mobileSearchForm} onSubmit={handleSearchSubmit}>
            <Search size={18} strokeWidth={1.75} className={styles.searchFieldIcon} aria-hidden />
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search products…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
              autoComplete="off"
              autoFocus
            />
          </form>
        </div>
      ) : null}
    </div>
  );
}
