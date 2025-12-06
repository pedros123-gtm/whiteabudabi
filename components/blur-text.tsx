"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface BlurTextProps {
  text: string
  className?: string
  delay?: number
  animateByWord?: boolean
}

/**
 * BlurText Component
 * A reusable blur-in text animation component using Framer Motion.
 * Animates each word with a staggered blur-to-clear effect.
 */
export function BlurText({ text, className = "", delay = 0, animateByWord = true }: BlurTextProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [delay])

  const words = text.split(" ")

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const wordVariants = {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 8,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  if (!animateByWord) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0, filter: "blur(12px)", y: 8 }}
        animate={isVisible ? { opacity: 1, filter: "blur(0px)", y: 0 } : { opacity: 0, filter: "blur(12px)", y: 8 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {text}
      </motion.span>
    )
  }

  return (
    <motion.span
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={wordVariants} className="inline-block" style={{ marginRight: "0.3em" }}>
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}
