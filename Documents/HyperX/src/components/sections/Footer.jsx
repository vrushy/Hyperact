import React from 'react';
import Logo from '../ui/Logo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.left}>
          <Logo />
          <p className={styles.tagline}>
            Have an idea that needs form, flow, or feeling?<br />
            <strong>We're here to bring it to life — quietly, beautifully, intentionally.</strong>
          </p>
        </div>
        <div className={styles.right}>
          <p className={styles.copyright}>
            &copy; 2026 Hyperact Studio. Designing with soul. Creating with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
