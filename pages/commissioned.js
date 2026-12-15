import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.scss';
import Link from 'next/link';
import { stagger, fadeInUp } from '../animationConstants';
import { motion } from 'framer-motion';

const optimizeUrl = (url) =>
  url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,c_limit/');

const PROJECTS = [
  {
    href: '/commissioned/uag',
    label: 'Urban Atelier Group',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1681925803/photo-portfolio/commercial/hero-images/overview-63_k72iwu.jpg'
    ),
  },
  {
    href: '/commissioned/sylvain',
    label: 'SYLVAIN',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674491071/photo-portfolio/commercial/hero-images/sylvain-1_tme442.jpg'
    ),
  },
  {
    href: '/commissioned/off-white',
    label: 'OffWhite',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674481537/photo-portfolio/commercial/hero-images/off-white-1_kxizck.jpg'
    ),
  },
  {
    href: '/commissioned/chase-bank',
    label: 'Chase Bank',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674217616/photo-portfolio/commercial/hero-images/_H2A9368-1_z6uvrh.jpg'
    ),
  },
  {
    href: '/commissioned/freepik',
    label: 'FreePik',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1683149142/photo-portfolio/commercial/hero-images/hero_freepik_ewejs8.jpg'
    ),
  },
  {
    href: '/commissioned/loftie',
    label: 'Loftie',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1682970323/photo-portfolio/commercial/hero-images/LoftieKids_2_nfqmmj.jpg'
    ),
  },
  {
    href: '/commissioned/drjart',
    label: 'DrJart+',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1683207776/photo-portfolio/commercial/hero-images/Dermaclear.mov.00_00_02_16.Still003_copy_ql0w03.jpg'
    ),
  },
  {
    href: '/commissioned/vogue',
    label: 'Vogue',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674476528/photo-portfolio/commercial/hero-images/_MG_5091_du2qpw.jpg'
    ),
  },
  {
    href: '/commissioned/telva',
    label: 'Telva',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674478322/photo-portfolio/commercial/hero-images/Telva-12_nxofkn.jpg'
    ),
  },
  {
    href: '/commissioned/henry-julier',
    label: 'Henry Julier',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674494298/photo-portfolio/commercial/henry-julier/henry-julier-5_d7via9.jpg'
    ),
  },
  {
    href: '/commissioned/arizona',
    label: 'Arizona',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674495450/photo-portfolio/commercial/arizona/Arizona-3_eiqb3n.jpg'
    ),
  },
  {
    href: '/commissioned/olea',
    label: 'Olea Herbals',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1672158055/photo-portfolio/commercial/olea/Olea1545_viviy7.jpg'
    ),
  },
  {
    href: '/commissioned/pace',
    label: 'Pace',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674217789/photo-portfolio/commercial/hero-images/_H2A7126_jwf83a.jpg'
    ),
  },
  {
    href: '/commissioned/nuvolari',
    label: 'Nuvolari - Fuori Corso',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1675277903/photo-portfolio/commercial/hero-images/nuvolari-6_kztbry.jpg'
    ),
  },
  {
    href: '/commissioned/usb',
    label: 'Union Savings Bank',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1675374678/photo-portfolio/commercial/hero-images/USB-_Dance_etc-4_sho8xi.jpg'
    ),
  },
  {
    href: '/commissioned/airama',
    label: 'Airama',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1675375053/photo-portfolio/commercial/hero-images/Airama-1_kldudw.jpg'
    ),
  },
  {
    href: '/commissioned/sunday-times',
    label: 'The Sunday Times',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1675375192/photo-portfolio/commercial/hero-images/sunday-times-7_xc0mqz.jpg'
    ),
  },
  {
    href: '/commissioned/wok-bao',
    label: 'Wok & Bao',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674482319/photo-portfolio/commercial/hero-images/_H2A6769-1_bhhfyp.jpg'
    ),
  },
  {
    href: '/commissioned/dazzler',
    label: 'Dazzler Hotel',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674483474/photo-portfolio/commercial/hero-images/Dazzler-4_let0jp.jpg'
    ),
  },
  {
    href: '/commissioned/stone-island',
    label: 'StoneIsland',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1671752257/photo-portfolio/commercial/stone-island/Stone_Island0004_ney899.jpg'
    ),
  },
  {
    href: '/commissioned/mrka',
    label: 'MRKA',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674488361/photo-portfolio/commercial/hero-images/MRKA-sho-1_psn6vo.jpg'
    ),
  },
  {
    href: '/commissioned/lonely-clay',
    label: 'Lonely clay',
    image: optimizeUrl(
      'https://res.cloudinary.com/acm-85/image/upload/v1674492869/photo-portfolio/commercial/hero-images/ceramics_30_zjqamu.jpg'
    ),
  },
];

const DEFAULT_IMAGE = PROJECTS[0].image;

export default function Commissioned() {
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
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: -100,
            pointerEvents: 'none',
          }}
        >
          {PROJECTS.map((project, index) => {
            const isActive = backgroundImage === project.image;
            const shouldRender = index === 0 || isActive || preloadAll;
            if (!shouldRender) return null;

            return (
              <img
                key={project.href}
                src={project.image}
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
        </div>
        <div
          className={` ${styles.verticalAlign} ${styles.list__block} ${styles.centered} `}
        >
          <motion.ul variants={stagger} className={styles.list}>
            {PROJECTS.map((project) => (
              <motion.div
                key={project.href}
                exit={{ opacity: 0 }}
                variants={fadeInUp}
              >
                <Link
                  href={project.href}
                  onMouseEnter={() => setBackgroundImage(project.image)}
                >
                  {project.label}
                </Link>
              </motion.div>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </>
  );
}
