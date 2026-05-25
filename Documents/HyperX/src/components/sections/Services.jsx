import React from 'react';
import { services } from '../../data/services';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section className={styles.services} id="services-grid">
      <div className={`${styles.container} container`}>
        <div className={`${styles.gridContainer} reveal-fade-up`}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`${styles.card} reveal-fade-up delay-${(index + 1) * 100}`}
            >
              <div className={styles.iconContainer}>
                <img
                  src={service.icon}
                  alt={`${service.title} icon`}
                  className={styles.icon}
                />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
