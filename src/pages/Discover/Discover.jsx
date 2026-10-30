import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import CornerBrackets from '../../components/CornerBrackets/CornerBrackets';
import { SITE_CONFIG } from '../../config';
import styles from './Discover.module.css';

export default function Discover() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.content}>
          <h1 className={styles.pageTitle}>discover</h1>

          <CornerBrackets className={styles.bracketsWrapper}>
            <div className={styles.infoBox}>
              <h2 className={styles.subtitle}>Envision the Future</h2>
              <p className={styles.introParagraph}>
                {SITE_CONFIG.tagline}
              </p>

              <div className={styles.pillarsGrid}>
                <div className={styles.pillarCard}>
                  <span className={styles.pillarNumber}>01</span>
                  <h3 className={styles.pillarTitle}>Ideation & Validation</h3>
                  <p className={styles.pillarDesc}>
                    Develop problem-solving solutions with guidance from seasoned startup practitioners.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <span className={styles.pillarNumber}>02</span>
                  <h3 className={styles.pillarTitle}>Expert Mentorship</h3>
                  <p className={styles.pillarDesc}>
                    Work directly 1-on-1 with industry veterans and tech founders across diverse domains.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <span className={styles.pillarNumber}>03</span>
                  <h3 className={styles.pillarTitle}>Exclusive Bootcamps</h3>
                  <p className={styles.pillarDesc}>
                    Sharpen your market validation, product design, financial modeling, and pitching skills.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <span className={styles.pillarNumber}>04</span>
                  <h3 className={styles.pillarTitle}>Pitch & Funding</h3>
                  <p className={styles.pillarDesc}>
                    Present your venture to judges, angel investors, and venture capitalists at the Grand Finals.
                  </p>
                </div>
              </div>

              <div className={styles.actionRow}>
                <Link to="/timeline" className={styles.actionBtn}>
                  View Timeline
                </Link>
                <Link to="/mentors" className={styles.actionBtn}>
                  Meet Mentors
                </Link>
              </div>
            </div>
          </CornerBrackets>
        </div>
      </main>
    </div>
  );
}

