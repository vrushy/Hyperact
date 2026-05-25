import React, { useState } from 'react';
import styles from './KineticType.module.css';

export default function KineticType() {
  const [hoveredWord, setHoveredWord] = useState('we');

  return (
    <section className={styles.kineticSection}>
      <div className={`${styles.container} container`}>
        <div className={`${styles.left} reveal-fade-up ${styles.hasHovered}`}>
          <div className={`${styles.textRow} ${hoveredWord === 'we' ? styles.activeRow : ''}`}>
            <span
              className={`${styles.word} ${styles.we} ${hoveredWord === 'we' ? styles.activeWord : ''}`}
              onMouseEnter={() => setHoveredWord('we')}
            >
              WE
            </span>
          </div>
          <div className={`${styles.textRow} ${hoveredWord === 'craft' ? styles.activeRow : ''}`}>
            <span
              className={`${styles.word} ${styles.craft} ${hoveredWord === 'craft' ? styles.activeWord : ''}`}
              onMouseEnter={() => setHoveredWord('craft')}
            >
              CRAFT
            </span>
          </div>
          <div className={`${styles.textRow} ${hoveredWord === 'help' ? styles.activeRow : ''}`}>
            <span
              className={`${styles.word} ${styles.help} ${hoveredWord === 'help' ? styles.activeWord : ''}`}
              onMouseEnter={() => setHoveredWord('help')}
            >
              HELP
            </span>
          </div>
          <div className={`${styles.textRow} ${hoveredWord === 'act' ? styles.activeRow : ''}`}>
            <span
              className={`${styles.word} ${styles.act} ${hoveredWord === 'act' ? styles.activeWord : ''}`}
              onMouseEnter={() => setHoveredWord('act')}
            >
              ACT
            </span>
          </div>
        </div>
        <div className={`${styles.right} reveal-fade-up delay-200`}>
          <div className={styles.visualWrapper}>
            <div
              className={styles.visualTrack}
              style={{
                transform: hoveredWord === 'we' ? 'translateY(0%)' :
                           hoveredWord === 'craft' ? 'translateY(-25%)' :
                           hoveredWord === 'help' ? 'translateY(-50%)' :
                           hoveredWord === 'act' ? 'translateY(-75%)' : 'translateY(0%)'
              }}
            >
              <div className={`${styles.visualImageWrapper} ${hoveredWord === 'we' ? styles.activeImage : ''}`}>
                <img src="/images/we.png" alt="We visual" className={styles.visualImage} />
              </div>
              <div className={`${styles.visualImageWrapper} ${hoveredWord === 'craft' ? styles.activeImage : ''}`}>
                <img src="/images/craft.png" alt="Craft visual" className={styles.visualImage} />
              </div>
              <div className={`${styles.visualImageWrapper} ${hoveredWord === 'help' ? styles.activeImage : ''}`}>
                <img src="/images/help.png" alt="Help visual" className={styles.visualImage} />
              </div>
              <div className={`${styles.visualImageWrapper} ${hoveredWord === 'act' ? styles.activeImage : ''}`}>
                <img src="/images/act.png" alt="Act visual" className={styles.visualImage} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
