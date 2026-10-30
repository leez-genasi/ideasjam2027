import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import styles from './Timeline.module.css';

const TIMELINE_EVENTS = [
  { id: 1, date: 'now', title: 'Registrations are open!', isCurrent: true },
  { id: 2, date: 'XX XXX 2027', title: 'Registration closes', isCurrent: false },
  { id: 3, date: 'XX XXX 2027', title: 'Bootcamp', isCurrent: false },
  { id: 4, date: 'XX XXX 2027', title: 'Preliminary Submissions', isCurrent: false },
  { id: 5, date: 'XX XXX 2027', title: 'Finalist Announcement', isCurrent: false },
  { id: 6, date: 'XX XXX 2027', title: 'Pitch Practice', isCurrent: false },
  { id: 7, date: 'XX XXX 2027', title: 'Finals', isCurrent: false },
];

export default function Timeline() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.timelineContent}>
          <h1 className={styles.pageTitle}>timeline</h1>

          <div className={styles.timelineList}>
            {TIMELINE_EVENTS.map((item, index) => {
              const isLast = index === TIMELINE_EVENTS.length - 1;

              return (
                <div key={item.id} className={styles.timelineItem}>
                  {/* Date badge */}
                  <span className={`${styles.eventDate} ${item.isCurrent ? styles.currentDate : ''}`}>
                    {item.date}
                  </span>

                  {/* Marker Node & Connector Line */}
                  <div className={styles.markerContainer}>
                    <div
                      className={`${styles.markerDot} ${
                        item.isCurrent ? styles.activeDot : ''
                      }`}
                    />
                    {!isLast && <div className={styles.connectorLine} />}
                  </div>

                  {/* Event Title */}
                  <h3 className={styles.eventTitle}>{item.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

