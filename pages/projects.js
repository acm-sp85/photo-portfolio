import React from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.scss';
import Link from 'next/link';
import { motion } from 'framer-motion';

const COMMISSIONED_IMG =
  'https://res.cloudinary.com/acm-85/image/upload/f_auto,q_auto,w_1200,c_limit/v1671572656/photo-portfolio/commercial/pace/_H2A7126_t5qgqa.jpg';
const PERSONAL_IMG =
  'https://res.cloudinary.com/acm-85/image/upload/f_auto,q_auto,w_1200,c_limit/v1675254182/photo-portfolio/personal/street-studies/Street-Studies-66_tkxugr.jpg';

export default function Projects() {
  return (
    <>
      <Head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link
          rel="preload"
          as="image"
          href={COMMISSIONED_IMG}
          {...{ fetchpriority: 'high' }}
        />
        <link
          rel="preload"
          as="image"
          href={PERSONAL_IMG}
          {...{ fetchpriority: 'high' }}
        />
      </Head>
      <motion.div
        className={styles.projects}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className={styles.projects__commissioned}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.1, 0.1, 0.8, 0.9] }}
        >
          <img
            src={COMMISSIONED_IMG}
            alt="Commissioned work"
            className={styles.projects__image}
            decoding="async"
            {...{ fetchpriority: 'high' }}
          />
          <div
            className={`${styles.verticalAlign} ${styles.list__block} ${styles.centered} ${styles.projects__content}`}
          >
            <ul className={styles.list}>
              <Link className={styles.list__name} href={'/commissioned'}>
                COMMISSIONED
              </Link>
            </ul>
          </div>
        </motion.div>

        <motion.div
          className={styles.projects__personal}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.1, 0.1, 0.8, 0.9] }}
        >
          <img
            src={PERSONAL_IMG}
            alt="Personal work"
            className={styles.projects__image}
            decoding="async"
            {...{ fetchpriority: 'high' }}
          />
          <div
            className={`${styles.verticalAlign} ${styles.list__block} ${styles.centered} ${styles.projects__content}`}
          >
            <ul className={styles.list}>
              <Link className={styles.list__name} href={'/personal'}>
                PERSONAL
              </Link>
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
