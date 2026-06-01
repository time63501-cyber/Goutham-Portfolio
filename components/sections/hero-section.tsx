"use client"

import Image from "next/image"
import type { PointerEvent } from "react"
import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowUpRight, Move3D } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Price", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

const proofPoints = [
  "3D websites",
  "AI automations",
  "client funnels",
]

export function HeroSection() {
  const [isPortraitDocked, setIsPortraitDocked] = useState(false)
  const lastTapAt = useRef(0)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 95, damping: 19, mass: 0.22 })
  const smoothY = useSpring(pointerY, { stiffness: 95, damping: 19, mass: 0.22 })
  const faceX = useTransform(smoothX, [-1, 1], [-42, 42])
  const faceY = useTransform(smoothY, [-1, 1], [-24, 24])
  const faceRotate = useTransform(smoothX, [-1, 1], [-3.2, 3.2])
  const headlineX = useTransform(smoothX, [-1, 1], [4, -4])

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2)
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2)
  }

  const settlePointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const handlePortraitPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch" || isPortraitDocked) return

    const now = window.performance.now()
    if (now - lastTapAt.current < 340) {
      setIsPortraitDocked(true)
      lastTapAt.current = 0
      return
    }

    lastTapAt.current = now
  }

  return (
    <section
      className="hero-stage relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#070A0D] px-4 text-[#D7E2EA] sm:px-8 md:px-10"
      onPointerMove={handlePointerMove}
      onPointerLeave={settlePointer}
    >
      <div className="hero-sheen-field" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <FadeIn delay={0} y={-18}>
        <motion.nav
          className="relative z-30 mx-auto flex w-fit items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2.5 shadow-[0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur-md min-[390px]:gap-4 min-[390px]:px-4 sm:gap-7 sm:px-5 sm:py-3 md:gap-12"
          initial={{ opacity: 0, y: -18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="text-[0.62rem] font-semibold uppercase leading-none text-[#D7E2EA]/82 transition hover:text-white min-[380px]:text-[0.7rem] sm:text-[0.86rem] md:text-[1.02rem]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              {link.label}
            </motion.a>
          ))}
        </motion.nav>
      </FadeIn>

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="pointer-events-none relative flex min-h-[63svh] flex-1 items-center justify-center pt-6 sm:min-h-[70svh] sm:pt-5">
          <motion.h1
            className="hero-heading mx-auto max-w-[calc(100vw-2rem)] select-none text-center text-[clamp(3.05rem,15.2vw,6.8rem)] font-black uppercase leading-[0.88] min-[380px]:max-w-[calc(100vw-2.5rem)] sm:max-w-[calc(100vw-4rem)] sm:text-[clamp(4.8rem,13vw,9rem)] md:max-w-[min(1180px,calc(100vw-5rem))] md:text-[clamp(6.4rem,10.7vw,11.2rem)]"
            style={{ x: headlineX }}
            aria-label="Hi, I'm Goutham"
            initial={{ opacity: 0, y: 46, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block">Hi, I&apos;m</span>
            {" "}
            <span className="block">Goutham</span>
          </motion.h1>

          <motion.div
            className="pointer-events-auto absolute left-1/2 top-[48%] z-20 w-[min(54vw,285px)] -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none active:cursor-grabbing min-[390px]:w-[min(58vw,320px)] sm:top-[50%] sm:w-[min(42vw,370px)] md:w-[min(25vw,405px)]"
            animate={{
              left: isPortraitDocked ? "calc(100% - 58px)" : "50%",
              top: isPortraitDocked ? "34%" : "48%",
              scale: isPortraitDocked ? 0.48 : 1,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 23, mass: 0.35 }}
            aria-label="Moveable 3D portrait"
            aria-pressed={isPortraitDocked}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (isPortraitDocked) setIsPortraitDocked(false)
            }}
            onDoubleClick={() => setIsPortraitDocked(true)}
            onPointerUp={handlePortraitPointerUp}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                setIsPortraitDocked((value) => !value)
              }
            }}
          >
            <motion.div
              className="hero-face-shell relative"
              style={{
                x: isPortraitDocked ? 0 : faceX,
                y: isPortraitDocked ? 0 : faceY,
                rotate: isPortraitDocked ? 0 : faceRotate,
              }}
              drag={!isPortraitDocked}
              dragElastic={0.16}
              dragMomentum={false}
              whileTap={{ scale: isPortraitDocked ? 1.04 : 0.985 }}
              whileHover={{ scale: isPortraitDocked ? 1.06 : 1.015 }}
              transition={{ type: "spring", stiffness: 170, damping: 22, mass: 0.24 }}
            >
              <Image
                src="/my_face2.png"
                alt="Goutham 3D creator portrait"
                width={1536}
                height={2048}
                priority
                sizes="(max-width: 390px) 54vw, (max-width: 640px) 58vw, (max-width: 1024px) 42vw, 25vw"
                draggable={false}
                className="hero-face-image h-auto w-full select-none object-contain"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-[8%] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/14 bg-white/[0.055] px-3.5 py-2 text-[0.62rem] font-medium uppercase text-white/72 backdrop-blur-xl sm:text-[0.7rem] md:bottom-[12%] md:left-auto md:right-[7%] md:translate-x-0 md:px-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.55 }}
          >
            <Move3D size={15} />
            <span className="sm:hidden">{isPortraitDocked ? "Tap to enlarge" : "Double tap to shrink"}</span>
            <span className="hidden sm:inline">{isPortraitDocked ? "Click to enlarge" : "Double click to shrink"}</span>
          </motion.div>
        </div>

        <div className="relative z-30 grid gap-5 pb-5 sm:grid-cols-[1fr_auto] sm:items-end sm:pb-8 md:pb-10">
          <FadeIn delay={0.25} y={18}>
            <div className="max-w-[31rem]">
              <p className="text-[0.82rem] font-light uppercase leading-snug text-[#D7E2EA]/80 min-[380px]:text-[0.92rem] sm:text-[1.08rem] md:text-[1.36rem]">
                I build premium websites, 3D product stories, and automation systems that turn attention into booked calls.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                {proofPoints.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[0.62rem] font-medium uppercase text-[#D7E2EA]/70 sm:px-3 sm:text-[0.7rem]"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.38} y={18}>
            <a
              href="#contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/22 bg-[#D7E2EA] px-4 py-3 text-[0.72rem] font-black uppercase text-[#080B0F] shadow-[0_20px_70px_rgba(215,226,234,0.24)] transition hover:-translate-y-0.5 hover:bg-white sm:px-6 sm:py-3.5 md:text-[0.86rem]"
            >
              Book a project
              <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
