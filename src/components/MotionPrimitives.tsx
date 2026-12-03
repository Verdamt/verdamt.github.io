import React, { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

const EASE_APPLE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Whisper-thin spring-damped sage reading progress line beneath the sticky Navbar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left"
      style={{ scaleX, backgroundColor: 'var(--sage)' }}
    />
  )
}

/**
 * Spring-physics Hero Parallax container: gently lifts & softens the Hero
 * as you scroll down toward the showcase carousel.
 */
export function ParallaxHero({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.35 })
  const y = useTransform(smooth, [0, 1], [0, -34])
  const opacity = useTransform(smooth, [0, 0.85], [1, 0.62])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </div>
  )
}

/**
 * Scroll-linked vertical depth & gentle scale lift for focal showcases (Carousel, Charts, Cards).
 * Bounded offset keeps layout crisp and overlap-free across all screen sizes.
 */
export function ParallaxFloat({
  children,
  offset = 24,
  scaleIn = false,
  className = '',
}: {
  children: React.ReactNode
  offset?: number
  scaleIn?: boolean
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 115, damping: 26, mass: 0.35 })
  const y = useTransform(smooth, [0, 0.5, 1], [offset, 0, -offset * 0.55])
  const scale = useTransform(smooth, [0, 0.35], [scaleIn ? 0.97 : 1, 1])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  )
}

/**
 * Crisp spring viewport reveal for sections and headers.
 */
export function RevealInView({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_APPLE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Staggered card grid container + item pair.
 */
export function StaggerGrid({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.065,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.52, ease: EASE_APPLE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
