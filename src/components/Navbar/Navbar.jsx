import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config';
import logoSvg from '../../assets/logo.svg';
import menuSvg from '../../assets/menu.svg';
import MobileDrawer from '../MobileDrawer/MobileDrawer';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          {/* Mobile Hamburger Button */}
          <button
            className={styles.hamburgerBtn}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <img src={menuSvg} alt="Menu" className={styles.menuIcon} />
          </button>

          {/* Brand Logo (Replaces plain text) */}
          <Link to="/" className={styles.brandLogoLink} aria-label="IdeasJam Home">
            <img src={logoSvg} alt="IdeasJam" className={styles.brandLogo} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className={styles.desktopNav}>
            <NavLink
              to="/discover"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Discover
            </NavLink>

            <NavLink
              to="/timeline"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Timeline
            </NavLink>

            <NavLink
              to="/showcase"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Showcase
            </NavLink>

            <NavLink
              to="/mentors"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              Mentors
            </NavLink>

            {SITE_CONFIG.registrationUrl ? (
              <a
                href={SITE_CONFIG.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.navLink} ${styles.registerBtn}`}
              >
                Register Now
              </a>
            ) : (
              <span
                className={`${styles.navLink} ${styles.registerBtn} ${styles.disabled}`}
                title="Registration form coming soon"
              >
                Register Now
              </span>
            )}
          </nav>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
