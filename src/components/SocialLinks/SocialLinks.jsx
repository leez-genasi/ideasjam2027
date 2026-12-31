import React from 'react';
import { SITE_CONFIG } from '../../config';
import instagramIcon from '../../assets/instagram.svg';
import telegramIcon from '../../assets/telegram.svg';
import garageLogo from '../../assets/garage.svg';
import styles from './SocialLinks.module.css';

export default function SocialLinks({ className = '' }) {
  const { instagram, telegram, garage } = SITE_CONFIG.socials;

  return (
    <div className={`${styles.socialContainer} ${className}`}>
      <div className={styles.socialLinks}>
          {telegram ? (
            <a
              href={telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className={styles.socialLink}
            >
              <img src={telegramIcon} alt="Telegram" className={styles.icon} />
            </a>
          ) : (
            <span
              className={`${styles.socialLink} ${styles.disabled}`}
              title="Telegram channel coming soon"
              aria-label="Telegram (Coming soon)"
            >
              <img src={telegramIcon} alt="Telegram" className={styles.icon} />
            </span>
          )}
          {instagram ? (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={styles.socialLink}
            >
              <img src={instagramIcon} alt="Instagram" className={styles.icon} />
            </a>
          ) : (
            <span className={`${styles.socialLink} ${styles.disabled}`} aria-label="Instagram">
              <img src={instagramIcon} alt="Instagram" className={styles.icon} />
            </span>
          )}
          <a 
            href={garage}
            aria-label="Garage@EEE"
            className={`${styles.socialLink} ${styles.garageLink}`}>
              <img src={garageLogo} alt="Garage@EEE" className={styles.garageIcon} />
            </a>
      </div>
    </div>
    
  );
}

