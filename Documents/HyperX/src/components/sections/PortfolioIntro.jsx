import React from 'react';
import styles from './PortfolioIntro.module.css';

export default function PortfolioIntro() {
  return (
    <section className={styles.portfolioIntro} id="portfolio">
      <div className={`${styles.container} container`}>
        <div className={`${styles.left} reveal-fade-up`}>
          <h2 className={styles.heading}>
            A proven record of <span className={styles.accent}>solving product problems</span> with precision and purpose.
          </h2>
        </div>
        <div className={`${styles.right} reveal-fade-up delay-100`}>
          <p className={styles.text}>
            Our portfolio reflects a commitment to solving real-world digital product challenges through strategic thinking, user-centric design, and close collaboration.
          </p>
        </div>
      </div>
    </section>
  );
}
