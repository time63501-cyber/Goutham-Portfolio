"use client"

import { FadeIn } from "@/components/fade-in"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col items-center justify-center bg-[#0C0C0C] px-5 py-16 sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="hero-heading mb-6 text-center text-[3.2rem] font-black uppercase leading-none sm:mb-12 sm:text-[12vw] md:text-[160px]">
          Let&apos;s Talk
        </h2>
      </FadeIn>

      <FadeIn delay={0.2} y={30}>
        <p className="mb-10 max-w-xl text-center text-[0.98rem] font-light leading-relaxed text-[#D7E2EA] sm:mb-16 sm:text-[1.12rem] md:text-[1.35rem]">
          Ready to bring your ideas to life? Whether you need a stunning website,
          a powerful app, or intelligent automation - I&apos;m here to help.
        </p>
      </FadeIn>

      <FadeIn delay={0.35} y={20}>
        <a
          href="mailto:hello@yourname.com"
          className="mb-12 flex max-w-full items-center justify-center gap-3 break-all text-center text-[1.05rem] font-medium text-[#D7E2EA] transition-opacity hover:opacity-70 min-[380px]:text-xl sm:mb-20 sm:text-2xl md:text-3xl"
        >
          <Mail className="h-6 w-6 flex-shrink-0 sm:h-8 sm:w-8" />
          hello@yourname.com
        </a>
      </FadeIn>

      <FadeIn delay={0.5} y={20}>
        <div className="flex items-center gap-7 sm:gap-8">
          <a
            href="#"
            className="text-[#D7E2EA] transition-opacity hover:opacity-70"
            aria-label="GitHub"
          >
            <Github className="h-7 w-7 sm:h-8 sm:w-8" />
          </a>
          <a
            href="#"
            className="text-[#D7E2EA] transition-opacity hover:opacity-70"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-7 w-7 sm:h-8 sm:w-8" />
          </a>
          <a
            href="#"
            className="text-[#D7E2EA] transition-opacity hover:opacity-70"
            aria-label="Twitter"
          >
            <Twitter className="h-7 w-7 sm:h-8 sm:w-8" />
          </a>
        </div>
      </FadeIn>

      <FadeIn delay={0.65} y={20} className="mt-auto pt-16 sm:pt-20">
        <p className="text-center text-sm text-[#D7E2EA]/40">
          (c) 2026 All rights reserved. Built with passion and code.
        </p>
      </FadeIn>
    </section>
  )
}
