import React from 'react';
import styles from './CornerBrackets.module.css';

function CornerSvg() {
  return (
    <svg
      width="54"
      height="54"
      viewBox="0 0 54 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.cornerSvg}
    >
      <path
        d="M1 53H14V14H53V1H1V53Z"
        fill="var(--color-bg)"
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function CornerBrackets({
  children,
  className = '',
  contentClassName = '',
  scrollable = false,
}) {
  return (
    <div
      className={`${styles.wrapper} ${
        scrollable ? styles.scrollableWrapper : ''
      } ${className}`}
    >
      {/* 4 Corner Markers (Fixed in frame perimeter) */}
      <div className={`${styles.corner} ${styles.topLeft}`}>
        <CornerSvg />
      </div>
      <div className={`${styles.corner} ${styles.topRight}`}>
        <CornerSvg />
      </div>
      <div className={`${styles.corner} ${styles.bottomLeft}`}>
        <CornerSvg />
      </div>
      <div className={`${styles.corner} ${styles.bottomRight}`}>
        <CornerSvg />
      </div>

      {/* Inner Container */}
      <div
        className={`${styles.content} ${
          scrollable ? styles.scrollableContent : ''
        } ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
