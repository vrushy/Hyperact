import React from 'react';
import styles from './Logo.module.css';

export default function Logo({ light = false, className = '' }) {
  return (
    <div className={`${styles.logoContainer} ${className}`}>
      <img
        src="/images/logo.svg"
        alt="Hyperact Logo"
        className={`${styles.logoImg} ${light ? styles.light : ''}`}
      />
    </div>
  );
}
