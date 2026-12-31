import React from 'react';
import { Link } from 'react-router-dom';
import logoSvg from '../../assets/logo.svg';
import { SITE_CONFIG } from '../../config';
import CornerBrackets from '../../components/CornerBrackets/CornerBrackets';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import styles from './Home.module.css';

export default function Home() {
  return (
    <main className={styles.homeContainer}>
      <CornerBrackets
        className={styles.homeBrackets}
        contentClassName={styles.bracketContent}
      >
        <div className={styles.innerContent}>
        {/* Left Column: Brand & Hero */}
        <section className={styles.heroSection}>
          <div className={styles.titleGroup}>
            <h1 className={styles.mainTitle}>
              <img src={logoSvg} alt="IdeasJam 2027" className={styles.mainLogo} />
            </h1>
          </div>

          <p className={styles.description}>
            {SITE_CONFIG.tagline}
          </p>

          <div className={styles.registerDesktopWrapper}>
            {SITE_CONFIG.registrationUrl ? (
              <a
                href={SITE_CONFIG.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.registerCard}
              >
                Register Here
              </a>
            ) : (
              <button
                type="button"
                className={`${styles.registerCard} ${styles.disabledCard}`}
                title="Registration form coming soon"
              >
                Register Here
              </button>
            )}
          </div>
        </section>

        {/* Right Column (Desktop 2x2 Grid / Mobile Staggered Flow) */}
        <section className={styles.navigationSection}>
          <div className={styles.navGrid}>
            <Link to="/discover" className={`${styles.navCard} ${styles.cardDiscover}`}>
              <span className={styles.cardText}>Discover</span>
            </Link>

            <Link to="/mentors" className={`${styles.navCard} ${styles.cardMentors}`}>
              <span className={styles.cardText}>Mentors</span>
            </Link>

            <Link to="/showcase" className={`${styles.navCard} ${styles.cardShowcase}`}>
              <span className={styles.cardText}>Past Showcase</span>
            </Link>

            <Link to="/timeline" className={`${styles.navCard} ${styles.cardTimeline}`}>
              <span className={styles.cardText}>Timeline</span>
            </Link>
          </div>

          {/* Mobile Registration Card */}
          <div className={styles.registerMobileWrapper}>
            {SITE_CONFIG.registrationUrl ? (
              <a
                href={SITE_CONFIG.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.registerCard}
              >
                Register Here
              </a>
            ) : (
              <button
                type="button"
                className={`${styles.registerCard} ${styles.disabledCard}`}
                title="Registration form coming soon"
              >
                Register Here
              </button>
            )}
          </div>

          {/* Socials: Telegram & Instagram */}
          <div className={styles.socialsWrapper}>
            <SocialLinks />
          </div>
        </section>
        </div>
      </CornerBrackets>
    </main>
  );
}

