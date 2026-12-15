import React from 'react';
import styles from '../styles/Home.module.scss';
import Link from 'next/link';
import { motion } from 'framer-motion';

const GRAIN_FESTIVALS = [
  'DOC NYC (World Premiere, IFC Center & Cinépolis Chelsea)',
  'Brooklyn Film Festival',
  'Cleveland International Film Festival (CIFF)',
  'Milwaukee Film Festival',
  'Freep Film Festival (Detroit)',
  'Sebastopol Documentary Film Festival',
  'DART Film Festival (Santiago, Chile)',
  'International Center of Photography (ICP)',
  'PhotoMidwest Festival (Arts + Literature Laboratory)',
  'Medium Photo Film Festival',
];

export default function About() {
  return (
    <motion.div
      className={`${styles.about__container} ${styles.centered}`}
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.about__left}>
        <div className={styles.about__body}>
          <p className={styles.about__text}>
            Alex Contell is a Spanish-born photographer and filmmaker working at
            the intersection of street photography, documentary, and commercial
            storytelling. Born in Spain, he earned a Master&apos;s degree in
            Communication and Media Studies from CEU Cardenal Herrera University
            in Valencia before moving to New York City in 2013.
          </p>
          <p className={styles.about__text}>
            Defined by a cinematic sensibility and a deep commitment to analog
            craft, Contell&apos;s work captures the raw immediacy of urban life.
            In 2016, his solo exhibition <i>Don&apos;t Think Twice</i> unpacked
            the split-second decisions behind street photography, interrogating
            themes of self-censorship and the discipline of the edit.
          </p>
          <p className={styles.about__text}>
            That lifelong engagement with film led him to co-direct{' '}
            <a
              href="https://www.imdb.com/title/tt16262836/?ref_=vp_vi_tt"
              target="_blank"
              rel="noreferrer"
              className={styles.underlineLink}
            >
              <i>GRAIN: Analog Renaissance</i>
            </a>{' '}
            (2021) alongside Tommaso Sacconi. Bringing together influential
            photographers, darkrooms, and manufacturers&mdash;including Alec
            Soth, Bruce Gilden, Daniel Arnold, Andre D. Wagner, Richard Koci
            Hernandez, Kodak, Lomography, Film Ferrania, the Bushwick Community
            Darkroom, and the Penumbra Foundation&mdash;the feature documentary
            investigates the enduring creative pull of celluloid in a digital
            age.
          </p>

          <div className={styles.about__section}>
            <h2 className={styles.about__heading}>
              GRAIN: Selected Festivals &amp; Screenings
            </h2>
            <ul className={styles.about__list}>
              {GRAIN_FESTIVALS.map((festival) => (
                <li key={festival}>{festival}</li>
              ))}
            </ul>
          </div>

          <div className={styles.about__section}>
            <h2 className={styles.about__heading}>
              Distribution &amp; Availability
            </h2>
            <p className={styles.about__subtext}>
              Available across Amazon Prime Video, Apple TV, Tubi, Docsville,
              and Filmin (<i>Grain: resistencia analógica</i>), with educational
              and institutional distribution by Collective Eye Films. Official
              site:{' '}
              <a
                href="https://grainthemovie.com"
                target="_blank"
                rel="noreferrer"
                className={styles.underlineLink}
              >
                grainthemovie.com
              </a>
              .
            </p>
          </div>

          <div className={styles.about__section}>
            <h2 className={styles.about__heading}>Selected Clients</h2>
            <p className={styles.about__subtext}>
              Vogue &middot; The Sunday Times &middot; JPM Chase &middot;
              DrJart+ &middot; The Tennis Channel &middot; Spotify &middot; MTV
              &middot; Nike &middot; Off-White &middot; Studio Rondinone
              &middot; SYLVAIN &middot; Arizona Beverage Company &middot; Union
              Savings Bank &middot; Telva
            </p>
          </div>
        </div>
      </div>

      <div className={styles.about__right}>
        <div className={styles.about__right__top}></div>
        <div className={styles.about__right__bottom}>
          <h2 className={styles.about__contact}>CONTACT</h2>
          <h2 className={styles.about__contact}>Alex Contell</h2>
          <h2 className={styles.about__contact}>+1 516 590 9314</h2>
          <h2 className={styles.about__contact}>+34 679 671 884</h2>
          <a className={styles.about__contact} href="mailto:acontell@gmail.com">
            acontell@gmail.com
          </a>
          <br />
          <br />
          <Link
            className={styles.about__contact}
            href="https://www.instagram.com/alex_contell/"
            target="_blank"
            rel="noreferrer"
          >
            <p>Instagram</p>
          </Link>
          <Link
            className={styles.about__contact}
            href="https://www.imdb.com/name/nm3990386/?ref_=nv_sr_srsg_0"
            target="_blank"
            rel="noreferrer"
          >
            <p>IMDb</p>
          </Link>
          <Link
            className={styles.about__contact}
            href="https://grainthemovie.com"
            target="_blank"
            rel="noreferrer"
          >
            <p>GRAIN</p>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
