import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import styles from './Showcase.module.css';

export default function Showcase() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.content}>
          <h1 className={styles.pageTitle}>past highlights</h1>
        </div>
      </main>
    </div>
  );
}

