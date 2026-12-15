import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.scss';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { stagger, fadeInUp } from '../animationConstants';

const optimizeUrl = (url) =>
  url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,c_limit/');

const DESTINATIONS = [
  {
    href: 'gallery/italy',
    label: 'Italy',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514396/photo-portfolio/personal/italy/Italy-51_vjpgxc.jpg'
    ),
  },
  {
    href: 'gallery/oaxaca',
    label: 'Oaxaca',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674516421/photo-portfolio/personal/oaxaca/oaxaca-76_eatfsl.jpg'
    ),
  },
  {
    href: 'gallery/la',
    label: 'LA',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514406/photo-portfolio/personal/la/LA-18_elfn8q.jpg'
    ),
  },
  {
    href: 'gallery/new-orleans',
    label: 'New Orleans',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514417/photo-portfolio/personal/new-orleans/New_Orleans-21_uhenrq.jpg'
    ),
  },
  {
    href: 'gallery/spain',
    label: 'Spain',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514420/photo-portfolio/personal/spain/Spain-33_vkx7uq.jpg'
    ),
  },
  {
    href: 'gallery/morocco',
    label: 'Morocco',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674222649/photo-portfolio/commercial/hero-images/0437_pjgp4d.jpg'
    ),
  },
  {
    href: 'gallery/jordan',
    label: 'Jordan',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514405/photo-portfolio/personal/jordan/Jordan-50_x83akr.jpg'
    ),
  },
  {
    href: 'gallery/hawaii',
    label: 'Hawaii',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514390/photo-portfolio/personal/hawaii/Hawaii-26_ntvmvh.jpg'
    ),
  },
  {
    href: 'gallery/berlin',
    label: 'Berlin',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514338/photo-portfolio/personal/berlin/Berlin-2_htslaz.jpg'
    ),
  },
  {
    href: 'gallery/miami',
    label: 'Miami',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514935/photo-portfolio/personal/miami/Miami-10_rpcank.jpg'
    ),
  },
  {
    href: 'gallery/chicago',
    label: 'Chicago',
    className: styles.list__name,
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674514389/photo-portfolio/personal/chicago/Chicago-2_rgynym.jpg'
    ),
  },
];

const DEFAULT_IMAGE = DESTINATIONS[1].image; // Oaxaca

export default function Travel() {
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
            backgroundColor: 'white',
            zIndex: -100,
            pointerEvents: 'none',
          }}
        >
          {DESTINATIONS.map((destination) => {
            const isActive = backgroundImage === destination.image;
            const isDefault = destination.image === DEFAULT_IMAGE;
            const shouldRender = isDefault || isActive || preloadAll;
            if (!shouldRender) return null;

            return (
              <img
                key={destination.href}
                src={destination.image}
                alt=""
                aria-hidden="true"
                decoding="async"
                {...{ fetchpriority: isDefault ? 'high' : 'low' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  opacity: isActive ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                }}
              />
            );
          })}
        </div>
        <div className={styles.centered}>
          <motion.ul variants={stagger} className={styles.list}>
            {DESTINATIONS.map((destination) => (
              <motion.div
                key={destination.href}
                exit={{ opacity: 0 }}
                variants={fadeInUp}
              >
                <Link
                  href={destination.href}
                  onMouseEnter={() => setBackgroundImage(destination.image)}
                  className={destination.className}
                >
                  {destination.label}
                </Link>
              </motion.div>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </>
  );
}
