"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const projectImages = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=720&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=720&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=720&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=720&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=720&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=720&h=460&fit=crop&auto=format",
]

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const rowOneX = useTransform(scrollYProgress, [0, 1], ["-14%", "6%"])
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ["4%", "-16%"])

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] py-20 sm:py-28 md:py-36 overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "900px" }}
    >
      <motion.div className="mb-3 flex gap-3 will-change-transform" style={{ x: rowOneX }}>
        {[...projectImages, ...projectImages].map((src, i) => (
          <div
            key={`row1-${i}`}
            className="relative h-[190px] w-[300px] flex-shrink-0 overflow-hidden rounded-xl sm:h-[230px] sm:w-[370px] md:h-[260px] md:w-[420px]"
          >
            <Image
              src={src}
              alt="Project preview"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 370px, 420px"
              priority={false}
            />
          </div>
        ))}
      </motion.div>

      <motion.div className="flex gap-3 will-change-transform" style={{ x: rowTwoX }}>
        {[...projectImages].reverse().concat(projectImages).map((src, i) => (
          <div
            key={`row2-${i}`}
            className="relative h-[190px] w-[300px] flex-shrink-0 overflow-hidden rounded-xl sm:h-[230px] sm:w-[370px] md:h-[260px] md:w-[420px]"
          >
            <Image
              src={src}
              alt="Project preview"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 370px, 420px"
              priority={false}
            />
          </div>
        ))}
      </motion.div>
    </section>
  )
}
