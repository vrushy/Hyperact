import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="about">
      <div className={`${styles.container} container`}>
        <div className={`${styles.left} reveal-fade-up`}>
          <h1 className={styles.headline}>
            A studio that <span className={styles.underline}>solves</span> <span className={styles.accent}>your digital</span><br />product problems.
          </h1>
        </div>
        <div className={`${styles.right} reveal-fade-up delay-100`}>
          <p className={styles.bodyText}>
            We're a design studio focused on solving complex digital product challenges through user-centric design, smart strategy, and seamless collaboration—helping startups and brands build impactful, scalable, and beautiful digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
