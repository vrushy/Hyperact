import React from 'react';
import Logo from '../ui/Logo';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`${styles.container} container`}>
        <a href="#" className={styles.logoLink}>
          <Logo />
        </a>
        <ul className={styles.navLinks}>
          <li><a href="#portfolio" className={styles.link}>Case Studies</a></li>
          <li><a href="#services" className={styles.link}>About Us</a></li>
          <li><a href="#vision" className={styles.link}>Vision</a></li>
        </ul>
      </div>
    </nav>
  );
}
