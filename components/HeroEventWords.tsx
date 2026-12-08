'use client'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// The words come from content/events.ts (hero.rotatingWords).
export default function HeroEventWords({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0)
  // Stays in range even if the list changes while the page is open (e.g. hot reload).
  const word = words[index % words.length]

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => (i + 1) % words.length)
    }, 2400)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <span
  className="inline-flex max-w-full flex-col overflow-hidden text-[length:min(1em,12vw)]"
  style={{ height: '1.1em', verticalAlign: 'bottom' }}
>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="text-accent block whitespace-nowrap"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
