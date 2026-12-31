import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import CornerBrackets from '../../components/CornerBrackets/CornerBrackets';
import styles from './Timeline.module.css';

const TIMELINE_EVENTS = [
  { id: 1, date_start: '2027-01-20', date_end: '2027-02-17', title: 'Registration' },
  { id: 2, date_start: '2027-02-20', date_end: '2027-02-20', title: 'Bootcamp' },
  { id: 3, date_start: '2027-03-06', date_end: '2027-03-06', title: 'Preliminary Submissions' },
  { id: 4, date_start: '2027-03-13', date_end: '2027-03-13', title: 'Finalist Announcement' },
  { id: 5, date_start: '2027-03-20', date_end: '2027-03-20', title: 'Pitch Practice' },
  { id: 6, date_start: '2027-03-27', date_end: '2027-03-27', title: 'Finals' },
];

<<<<<<< HEAD
function getSingaporeDate() {
  const dateParts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Singapore',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  );

  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

function updateEventStatus(eventDateStart, eventDateEnd, today) {
  return eventDateStart <= today && today <= eventDateEnd;
}

function formatTimelineDate(dateString) {
  const dateParts = Object.fromEntries(
    new Intl.DateTimeFormat('en', {
      timeZone: 'UTC',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
      .formatToParts(new Date(`${dateString}T00:00:00Z`))
      .map(({ type, value }) => [type, value]),
  );

  return `${dateParts.day} ${dateParts.month} ${dateParts.year}`;
}

function formatTimelineDateRange(startDate, endDate) {
  const formattedStartDate = formatTimelineDate(startDate);

  if (startDate === endDate) return formattedStartDate;

  return `${formattedStartDate} - ${formatTimelineDate(endDate)}`;
=======
function updateEventStatus(eventDateStartString, eventDateEndString, today) {
  const eventDateStart = new Date(`${eventDateStartString}T00:00:00`);
  eventDateStart.setHours(0, 0, 0, 0);
  const eventDateEnd = new Date(`${eventDateEndString}T00:00:00`);
  eventDateEnd.setHours(0, 0, 0, 0);
  
  console.log(today);
  if (eventDateStart.getTime() < today.getTime() && eventDateStart.getTime() <= eventDateEnd.getTime()) return true;
  return false;
>>>>>>> 7b2294231904589dbe3ff76c73c5ced95b4436c3
}

export default function Timeline() {
  const [today, setToday] = useState(getSingaporeDate);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setToday(getSingaporeDate());
    }, 60_000);

    return () => window.clearInterval(timerId);
  }, [])


  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.timelineLayout}>
          <h1 className={styles.pageTitle}>timeline</h1>

          <CornerBrackets
            scrollable={true}
            className={styles.timelinePanel}
            contentClassName={styles.panelContent}
          >
            <div className={styles.timelineList}>
              {TIMELINE_EVENTS.map((item, index) => {
                const isLast = index === TIMELINE_EVENTS.length - 1;
                const isCurrent = updateEventStatus(item.date_start, item.date_end, today);

                return (
                  <div key={item.id} className={styles.timelineItem}>
                    {/* Date badge */}
                    <span className={`${styles.eventDate} ${isCurrent ? styles.currentDate : ''}`}>
                      {formatTimelineDateRange(item.date_start, item.date_end)}
                    </span>

                    {/* Event Title */}
                    <h3 className={styles.eventTitle}>{item.title}</h3>

                    {/* Marker Node & Connector Line */}
                    <div className={styles.markerContainer}>
                      <div
                        className={`${styles.markerDot} ${
                          isCurrent ? styles.activeDot : ''
                        }`}
                      />
                      {!isLast && <div className={styles.connectorLine} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </CornerBrackets>
        </div>
      </main>
    </div>
  );
}

