"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

interface AnimatedTextProps {
  text: string
  className?: string
}

export function AnimatedText({ text, className = "" }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"]
  })

  const characters = text.split("")

  return (
    <p ref={ref} className={`relative whitespace-normal break-words ${className}`}>
      {characters.map((char, i) => {
        const start = i / characters.length
        const end = (i + 1) / characters.length
        return (
          <Character 
            key={i} 
            char={char} 
            progress={scrollYProgress} 
            start={start} 
            end={end} 
          />
        )
      })}
    </p>
  )
}

function Character({ 
  char, 
  progress, 
  start, 
  end 
}: { 
  char: string
  progress: ReturnType<typeof useScroll>["scrollYProgress"]
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  
  return (
    <span className="relative inline">
      <span className="invisible">{char}</span>
      <motion.span 
        className="absolute left-0 top-0"
        style={{ opacity }}
      >
        {char}
      </motion.span>
    </span>
  )
}
