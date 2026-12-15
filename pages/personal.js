import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.scss';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { stagger, fadeInUp } from '../animationConstants';

const optimizeUrl = (url) =>
  url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,c_limit/');

const PERSONAL_SECTIONS = [
  {
    href: 'gallery/street-studies',
    label: 'Street Studies',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674222758/photo-portfolio/commercial/hero-images/_MG_1588-as-Smart-Object-1_axr644_fuhfmz.jpg'
    ),
  },
  {
    href: 'ram',
    label: 'Random Access Memory',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674246738/photo-portfolio/commercial/hero-images/89240017_rjivd6.jpg'
    ),
  },
  {
    href: 'gallery/old-old-ny',
    label: 'Old Old New York',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674222721/photo-portfolio/commercial/hero-images/Alex_Contell_-_Timeless_New_York-20_hagdc2.jpg'
    ),
  },
  {
    href: '/travel',
    label: 'Travel Log',
    className: `${styles.list__name} ${styles.with__transition}`,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674222649/photo-portfolio/commercial/hero-images/0437_pjgp4d.jpg'
    ),
  },
];

const DEFAULT_IMAGE = PERSONAL_SECTIONS[0].image;

export default function Personal() {
  const [backgroundImage, setBackgroundImage] = useState(DEFAULT_IMAGE);
  const [preloadAll, setPreloadAll] = useState(false);

  useEffect(() => {
    const startPreload = () => setPreloadAll(true);
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(startPreload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(startPreload, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link
          rel="preload"
          as="image"
          href={DEFAULT_IMAGE}
          {...{ fetchpriority: 'high' }}
        />
      </Head>
      <motion.div initial="initial" animate="animate" exit={{ opacity: 0 }}>
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'black',
            zIndex: -200,
          }}
        />
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: -100,
            pointerEvents: 'none',
          }}
        >
          {PERSONAL_SECTIONS.map((section, index) => {
            const isActive = backgroundImage === section.image;
            const shouldRender = index === 0 || isActive || preloadAll;
            if (!shouldRender) return null;

            return (
              <img
                key={section.href}
                src={section.image}
                alt=""
                aria-hidden="true"
                decoding="async"
                {...{ fetchpriority: index === 0 ? 'high' : 'low' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  opacity: isActive ? 0.6 : 0,
                  transition: 'opacity 0.3s ease',
                }}
              />
            );
          })}
        </motion.div>
        <div
          className={`${styles.list__block} ${styles.centered}`}
          style={{ height: '100vh', zIndex: '100' }}
        >
          <motion.ul
            variants={stagger}
            className={styles.list}
            exit={{ opacity: 0 }}
          >
            {PERSONAL_SECTIONS.map((section) => (
              <motion.div
                key={section.href}
                exit={{ opacity: 0 }}
                variants={fadeInUp}
              >
                <Link
                  className={section.className || styles.list__name}
                  href={section.href}
                  onMouseEnter={() => setBackgroundImage(section.image)}
                  onMouseLeave={() => setBackgroundImage(DEFAULT_IMAGE)}
                >
                  {section.label}
                </Link>
              </motion.div>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </>
  );
}
