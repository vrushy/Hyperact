import React from 'react';
import { portfolio } from '../../data/portfolio';
import Badge from '../ui/Badge';
import styles from './PortfolioGrid.module.css';

export default function PortfolioGrid() {
  return (
    <section className={styles.portfolioGrid}>
      <div className={`${styles.container} container`}>
        <div className={styles.grid}>
          {portfolio.map((project, index) => (
            <div
              key={project.id}
              className={`${styles.card} reveal-fade-up delay-${(index % 2 + 1) * 100}`}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.image}
                />
              </div>
              <div className={styles.info}>
                <div className={styles.headerRow}>
                  <h3 className={styles.title}>{project.title}</h3>
                </div>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.footerRow}>
                  <Badge>{project.badge}</Badge>
                  <div className={styles.arrowIcon}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
