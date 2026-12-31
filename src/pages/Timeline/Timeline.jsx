import React, { useEffect } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import styles from './Timeline.module.css';

const TIMELINE_EVENTS = [
  { id: 1, date_start: '2026-01-20', date_end: '2027-02-17', title: 'Registration opens', isCurrent: false },
  { id: 2, date_start: '2027-02-17', date_end: '2027-02-17', title: 'Registration closes', isCurrent: false },
  { id: 3, date_start: '2027-02-20', date_end: '2027-02-20', title: 'Bootcamp', isCurrent: false },
  { id: 4, date_start: '2027-03-06', date_end: '2027-03-06', title: 'Preliminary Submissions', isCurrent: false },
  { id: 5, date_start: '2027-03-13', date_end: '2027-03-13', title: 'Finalist Announcement', isCurrent: false },
  { id: 6, date_start: '2027-03-20', date_end: '2027-03-20', title: 'Pitch Practice', isCurrent: false },
  { id: 7, date_start: '2027-03-27', date_end: '2027-03-27', title: 'Finals', isCurrent: false },
];

function updateEventStatus(eventDateStartString, eventDateEndString, today) {
  const eventDateStart = new Date(`${eventDateStartString}T00:00:00`);
  eventDateStart.setHours(0, 0, 0, 0);
  const eventDateEnd = new Date(`${eventDateEndString}T00:00:00`);
  eventDateEnd.setHours(0, 0, 0, 0);
  
  console.log(today);
  console.log(eventDateStart)
  if (eventDateStart.getTime() < today.getTime() && eventDateStart.getTime() <= eventDateEnd.getTime()) return true;
  return false;
}

export default function Timeline() {
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    TIMELINE_EVENTS.map((item, index) => {
      console.log(item.title)
      item.isCurrent = updateEventStatus(item.date_start, item.date_end, today)
      console.log(item.isCurrent)
    })
  }, [])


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
                  {console.log(item.title, item.isCurrent)}
                  <span className={`${styles.eventDate} ${item.isCurrent ? styles.currentDate : ''}`}>
                    {item.date_start}
                  </span>

                  {/* Event Title */}
                  <h3 className={styles.eventTitle}>{item.title}</h3>

                  {/* Marker Node & Connector Line */}
                  <div className={styles.markerContainer}>
                    <div
                      className={`${styles.markerDot} ${
                        item.isCurrent ? styles.activeDot : ''
                      }`}
                    />
                    {!isLast && <div className={styles.connectorLine} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

