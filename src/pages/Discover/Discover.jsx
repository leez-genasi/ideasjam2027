import React from 'react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import Navbar from '../../components/Navbar/Navbar';
import CornerBrackets from '../../components/CornerBrackets/CornerBrackets';
import { SITE_CONFIG } from '../../config';
import styles from './Discover.module.css';

const faq = [
  {
    id: 1,
    question: 'Who can take part?',
    answer: 'Undergraduates from local and private universities, and JC, Poly and ITE students. All disciplines and experience levels are welcome, including beginners.',
  },
  {
    id: 2,
    question: 'How do I register, and is there a fee?',
    answer: 'Sign up at [link] between 20 January and 17 February 2027. It’s free to join.',
  },
  {
    id: 3,
    question: 'Do I need a team?',
    answer: 'No. You can register on your own, and we’ll match you with a team. Teams have 3 to 5 members, and smaller ones may be merged.',
  },
  {
    id: 4,
    question: 'Can we join with an existing start-up?',
    answer: 'Yes, as long as it isn’t a registered company.',
  },
  {
    id: 5,
    question: 'Is the bootcamp compulsory?',
    answer: 'Yes. It’s a one-day programme on 20 February 2027 at LT1, with workshops on business models and pitching.',
  },
  {
    id: 6,
    question: 'How does mentorship work?',
    answer: 'After registering, you’ll indicate your preferred mentors. Once matched, your team must meet its mentor at least twice before the proposal deadline.',
  },
  {
    id: 7,
    question: 'What do we need to submit?',
    answer: 'An investor deck and a 4-minute pitch video, by 6 March 2027. You don’t need a working prototype.',
  },
  {
    id: 8,
    question: 'What happens at the finale?',
    answer: 'The top 12 teams, including at least 3 pre-university teams, each give a 6-minute pitch followed by a 15-minute Q&A. The day ends with prizes and networking.',
  },
  {
    id: 9,
    question: 'Do we have to attend pitch practice and the finale if we aren’t finalists?',
    answer: 'No, but you’re welcome to come, support the finalists and pick up pitching tips.',
  },
  {
    id: 10,
    question: 'Will food be provided?',
    answer: 'Yes, meals and refreshments are provided during lunch segments.',
  },
  {
    id: 11,
    question: 'I still have a question. Who can I ask?',
    answer: 'Email ntuideasjam@gmail.com or message @ideasjam_ntu on Instagram.',
  },
]


export default function Discover() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.content}>
          <h1 className={styles.pageTitle}>discover</h1>

          <CornerBrackets
            scrollable={true}
            className={styles.bracketsWrapper}
            contentClassName={styles.scrollableContent}
          >
            <div className={styles.infoBox}>
              <p className={styles.introParagraph}>
                {SITE_CONFIG.tagline}
              </p>

              <div className={styles.pillarsGrid}>
                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Ideation & Validation</h3>
                  <p className={styles.cardDesc}>
                    Develop problem-solving solutions with guidance from seasoned startup practitioners.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Expert Mentorship</h3>
                  <p className={styles.cardDesc}>
                    Work directly 1-on-1 with industry veterans and tech founders across diverse domains.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Exclusive Bootcamps</h3>
                  <p className={styles.cardDesc}>
                    Sharpen your market validation, product design, financial modeling, and pitching skills.
                  </p>
                </div>

                <div className={styles.pillarCard}>
                  <h3 className={styles.cardTitle}>Pitch & Funding</h3>
                  <p className={styles.cardDesc}>
                    Present your venture to judges, angel investors, and venture capitalists at the Grand Finals.
                  </p>
                </div>
              </div>

              <br /> 

              <div className= {styles.theme}>
                <h2 className={styles.subtitle}>Envision the Future: Empowering a Changing World</h2>
                <p className={styles.introParagraph}>This year's theme XXX</p>
                <div className={styles.themeGrid}>
                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Healthcare & Longevity</h3>
                    <p className={styles.cardDesc}>
                      Creating healthcare solutions that adapt to our growing and changing
   communities.
                    </p>
                  </div>

                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Security & Resilience</h3>
                    <p className={styles.cardDesc}>
                      Innovations that keep us protected from the uncertainties and dangers
   of tomorrow.
                    </p>
                  </div>

                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Education & Development</h3>
                    <p className={styles.cardDesc}>
                      Ideas that help people to engage in lifelong learning and to consistently remould themselves.
                    </p>
                  </div>

                  <div className={styles.themeCard}>
                    <h3 className={styles.cardTitle}>Lifestyle & Community</h3>
                    <p className={styles.cardDesc}>
                      Unlocking ways to keep people connected to their communities through their daily experiences.
                    </p>
                  </div>
                </div>
              </div>

              <div className = {styles.faq}>
                <h2 className = {styles.faq}>Frequently-Asked Questions</h2>
                {faq.map(item => {
                  return (
                    <Accordion className = {styles.faqAccordion} id = {item.id}>
                      <AccordionSummary className = {styles.faqAccordionSummary} expandIcon = {<ExpandMore />}>
                        {item.question}
                      </AccordionSummary>
                      <AccordionDetails className = {styles.faqAccordionDetails}>{item.answer}</AccordionDetails>
                    </Accordion>
                  )
                })}
              </div>
              <div className={styles.actionRow}>
                <Link to="/timeline" className={styles.actionBtn}>
                  View Timeline
                </Link>
                <Link to="/mentors" className={styles.actionBtn}>
                  Meet Mentors
                </Link>
              </div>
            </div>
          </CornerBrackets>
        </div>
      </main>
    </div>
  );
}

