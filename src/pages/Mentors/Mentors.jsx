import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import CornerBrackets from '../../components/CornerBrackets/CornerBrackets';
import avatarSilhouette from '../../assets/avatar-silhouette.svg';
import styles from './Mentors.module.css';

// Sample mentor placeholders matching Figma specs (<Name Tan XX XXX>, <Title>, <Company>)
const MENTORS_DATA = [
  { id: 1, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 2, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 3, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 4, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 5, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 6, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 7, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 8, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 9, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 10, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 11, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
  { id: 12, name: '<Name Tan XX XXX>', title: '<Title>', company: '<Company>' },
];

export default function Mentors() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.mentorsLayout}>
          {/* Page Heading */}
          <h1 className={styles.pageTitle}>mentors</h1>

          {/* Fixed Corner Brackets framing a scrollable inner mentor grid */}
          <CornerBrackets
            scrollable={true}
            className={styles.bracketsContainer}
            contentClassName={styles.scrollableContent}
          >
            <div className={styles.mentorGrid}>
              {MENTORS_DATA.map((mentor) => (
                <div key={mentor.id} className={styles.mentorCard}>
                  <div className={styles.avatarBox}>
                    <img
                      src={avatarSilhouette}
                      alt={mentor.name}
                      className={styles.avatarImage}
                    />
                  </div>
                  <div className={styles.mentorInfo}>
                    <p className={styles.mentorName}>{mentor.name}</p>
                    <p className={styles.mentorRole}>
                      {mentor.title}, {mentor.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CornerBrackets>
        </div>
      </main>
    </div>
  );
}
