import React, { useState, useEffect, useCallback } from 'react';
import styles from '../styles/Home.module.scss';
import { searchAll } from '../lib/cloudinary';
import { AnimatePresence, motion } from 'framer-motion';

const PRELOAD_BUFFER = 3;
const CLOUDINARY_TRANSFORM = 'f_auto,q_auto,w_1200,c_limit/';

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function toOptimizedUrl(key, baseUrl) {
  if (!key) return '';
  if (key.startsWith('http')) {
    return key.includes('/upload/f_auto')
      ? key
      : key.replace('/upload/', `/upload/${CLOUDINARY_TRANSFORM}`);
  }
  return `${baseUrl}${CLOUDINARY_TRANSFORM}${key}`;
}

export default function Ram({ imageKeys, imageBase }) {
  const [deck, setDeck] = useState(null);
  const [index, setIndex] = useState(0);

  // Shuffle on mount to avoid SSR/client hydration mismatches
  useEffect(() => {
    if (!imageKeys || imageKeys.length === 0) return;
    setDeck(shuffleArray(imageKeys));
    setIndex(0);
  }, [imageKeys]);

  // Preload the next few upcoming memories for instant navigation
  useEffect(() => {
    if (!deck || deck.length <= 1) return;

    const count = Math.min(PRELOAD_BUFFER, deck.length - 1);
    for (let offset = 1; offset <= count; offset += 1) {
      const nextKey = deck[(index + offset) % deck.length];
      const nextSrc = toOptimizedUrl(nextKey, imageBase);
      if (nextSrc) {
        const img = new window.Image();
        img.src = nextSrc;
      }
    }
  }, [deck, index, imageBase]);

  const handleNext = useCallback(() => {
    if (!deck || deck.length === 0) return;
    if (index < deck.length - 1) {
      setIndex((prev) => prev + 1);
      return;
    }
    // Reshuffle a new deck, avoiding an immediate repeat of the current photo
    const lastKey = deck[index];
    const nextDeck = shuffleArray(imageKeys);
    if (nextDeck.length > 1 && nextDeck[0] === lastKey) {
      [nextDeck[0], nextDeck[1]] = [nextDeck[1], nextDeck[0]];
    }
    setDeck(nextDeck);
    setIndex(0);
  }, [deck, index, imageKeys]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'ArrowRight' || e.code === 'Space') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext]);

  const currentKey = deck ? deck[index] : null;
  const currentSrc = currentKey ? toOptimizedUrl(currentKey, imageBase) : '';

  return (
    <div className={styles.ram__block}>
      <div className={styles.ram__stage}>
        <AnimatePresence mode="wait">
          {currentSrc && (
            <motion.img
              key={currentKey}
              src={currentSrc}
              alt="Random Access Memory photograph"
              className={styles.ram__images}
              decoding="async"
              {...{ fetchpriority: 'high' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={handleNext}
            />
          )}
        </AnimatePresence>
      </div>

      <div className={styles.ram__footer}>
        {deck && deck.length > 0 && (
          <div className={styles.ram__controls}>
            <button
              type="button"
              className={styles.ram__navButton}
              onClick={handleNext}
              aria-label="Next memory"
            >
              next →
            </button>
          </div>
        )}
        <p className={styles.ram__text}>
          &lsquo;Random Access Memories&rsquo; is a dynamic exploration of
          thought. Presented as a randomized personal diary, it reflects the
          unpredictable nature of memory recall. The collection invites us to
          consider how our imperfect memories shape our identity.
        </p>
        <p className={styles.ram__poolSize}>
          {imageKeys.length} images in pool
        </p>
      </div>
    </div>
  );
}

// via getStaticProps we fetch every page of images at build time
export async function getStaticProps() {
  const resources = await searchAll({
    expression: `folder="photo-portfolio/random-access-memories"`,
  });

  const imageBase = `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`;
  const imageKeys = resources
    .filter((r) => r && r.secure_url)
    .map((r) =>
      r.secure_url.startsWith(imageBase)
        ? r.secure_url.slice(imageBase.length)
        : r.secure_url
    );

  return {
    props: { imageKeys, imageBase },
  };
}
