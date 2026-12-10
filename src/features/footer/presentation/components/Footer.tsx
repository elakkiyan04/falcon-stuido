'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Facebook, Instagram } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { TruvoLogo } from './TruvoLogo';
import styles from './Footer.module.css';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100089789850062',
    ariaLabel: 'Falcon Studio on Facebook',
    Icon: Facebook,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/_falcon_studio4',
    ariaLabel: 'Falcon Studio on Instagram',
    Icon: Instagram,
  },
] as const;

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container-editorial" data-aos={isHome ? 'fade' : undefined}>
        <div className={styles.topRow}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brand}>
              {siteConfig.studioName.toUpperCase()}
            </Link>
          </div>

          <span className={styles.verticalDivider} aria-hidden="true" />

          <nav className={styles.navCol} aria-label="Footer navigation">
            <ul className={styles.navList}>
              {siteConfig.navigation.map((item) => (
                <li key={item.label} className={styles.navItem}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className={styles.socialItem}>
                {SOCIAL_LINKS.map(({ name, href, ariaLabel, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ariaLabel}
                    className={styles.socialLink}
                  >
                    <Icon size={12} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                ))}
              </li>
            </ul>
          </nav>

          <span className={styles.verticalDivider} aria-hidden="true" />

          <div className={styles.developerCol}>
            <span className={styles.developedBy}>Developed by</span>
            <TruvoLogo
              href={siteConfig.developer.websiteUrl}
              ariaLabel={siteConfig.developer.name}
            />
          </div>
        </div>

        <hr className={styles.horizontalDivider} />

        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            &copy; {currentYear} {siteConfig.studioName}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
