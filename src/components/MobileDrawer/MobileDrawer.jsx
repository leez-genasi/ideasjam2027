import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { SITE_CONFIG } from '../../config';
import logoSvg from '../../assets/logo.svg';
import closeSvg from '../../assets/close.svg';
import styles from './MobileDrawer.module.css';

export default function MobileDrawer({ isOpen, onClose }) {
  // Prevent scrolling when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.topBar}>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close menu"
          >
            <img src={closeSvg} alt="Close" className={styles.closeIcon} />
          </button>
        </div>

        <div className={styles.logoSection}>
          <NavLink to="/" onClick={onClose}>
            <img src={logoSvg} alt="IdeasJam Logo" className={styles.logo} />
          </NavLink>
        </div>

        <nav className={styles.navMenu}>
          <NavLink
            to="/discover"
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
            onClick={onClose}
          >
            Discover
          </NavLink>

          <NavLink
            to="/timeline"
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
            onClick={onClose}
          >
            Timeline
          </NavLink>

          <NavLink
            to="/showcase"
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
            onClick={onClose}
          >
            Showcase
          </NavLink>

          <NavLink
            to="/mentors"
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
            onClick={onClose}
          >
            Mentors
          </NavLink>

          {SITE_CONFIG.registrationUrl ? (
            <a
              href={SITE_CONFIG.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.navItem} ${styles.registerItem}`}
              onClick={onClose}
            >
              Register Now
            </a>
          ) : (
            <span
              className={`${styles.navItem} ${styles.registerItem} ${styles.disabledItem}`}
              title="Registration form coming soon"
            >
              Register Now
            </span>
          )}
        </nav>
      </div>
    </div>
  );
}

