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
              <p className={styles.introParagraph}>
                {SITE_CONFIG.tagline}
              </p>

              <div className={styles.pillarsGrid}>
                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Ideation & Validation</h3>
                  <p className={styles.cardDesc}>
                    Develop problem-solving solutions with guidance from seasoned startup practitioners.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Expert Mentorship</h3>
                  <p className={styles.cardDesc}>
                    Work directly 1-on-1 with industry veterans and tech founders across diverse domains.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Exclusive Bootcamps</h3>
                  <p className={styles.cardDesc}>
                    Sharpen your market validation, product design, financial modeling, and pitching skills.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Pitch & Funding</h3>
                  <p className={styles.cardDesc}>
                    Present your venture to judges, angel investors, and venture capitalists at the Grand Finals.
                  </p>
                </div>
              </div>

              <br /> 

              <div className= {styles.theme}>
                <h2 className={styles.subtitle}>Envision the Future: Empowering a Changing World</h2>
                <p className={styles.introParagraph}>This year's theme XXX</p>
                <div className={styles.themeGrid}>
                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Healthcare & Longevity</h3>
                    <p className={styles.cardDesc}>
                      Creating healthcare solutions that adapt to our growing and changing
   communities.
                    </p>
                  </div>

                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Security & Resilience</h3>
                    <p className={styles.cardDesc}>
                      Innovations that keep us protected from the uncertainties and dangers
   of tomorrow.
                    </p>
                  </div>

                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Education & Development</h3>
                    <p className={styles.cardDesc}>
                      Ideas that help people to engage in lifelong learning and to consistently remould themselves.
                    </p>
                  </div>

                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Lifestyle & Community</h3>
                    <p className={styles.cardDesc}>
                      Unlocking ways to keep people connected to their communities through their daily experiences.
                    </p>
                  </div>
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

