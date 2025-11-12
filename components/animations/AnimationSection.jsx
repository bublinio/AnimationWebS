'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  fullHeight = true,
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px',
  })

  return (
    <div className="w-full overflow-hidden">
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{
          duration: 0.8,
          delay,
          ease: 'easeOut',
        }}
        className={`
          ${fullHeight ? 'min-h-screen' : 'min-h-[50vh]'} 
          flex flex-col justify-center items-center 
          w-full
          ${className}
        `}
      >
        <div className="container-custom w-full">{children}</div>
      </motion.section>
    </div>
  )
}

export const ScrollElement = ({
  children,
  direction = 'left',
  delay = 0,
  className = '',
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px',
  })

  const getInitialAnimation = () => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -30 }
      case 'right':
        return { opacity: 0, x: 30 }
      case 'up':
        return { opacity: 0, y: 30 }
      case 'down':
        return { opacity: 0, y: -30 }
      default:
        return { opacity: 0, x: -30 }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial={getInitialAnimation()}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : getInitialAnimation()}
      transition={{
        duration: 0.6,
        delay,
        ease: 'easeOut',
      }}
      className={`w-full max-w-full${className}`}
    >
      {children}
    </motion.div>
  )
}
