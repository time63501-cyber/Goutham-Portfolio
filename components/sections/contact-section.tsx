import { Mail, Phone } from "lucide-react"

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col items-center justify-center bg-[#0C0C0C] px-5 py-16 sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      <h2 className="hero-heading mb-6 text-center text-[3.2rem] font-black uppercase leading-none sm:mb-12 sm:text-[12vw] md:text-[160px]">
        Let&apos;s Talk
      </h2>

      <p className="mb-10 max-w-xl text-center text-[0.98rem] font-light leading-relaxed text-[#D7E2EA] sm:mb-16 sm:text-[1.12rem] md:text-[1.35rem]">
        Ready to bring your ideas to life? Whether you need a stunning website,
        a powerful app, or intelligent automation - I&apos;m here to help.
      </p>

      <div className="mb-12 flex flex-col items-center justify-center gap-4 text-center sm:mb-20">
        <a
          href="mailto:avvarugoutham07@gmail.com"
          className="flex items-center gap-3 break-all text-[1.05rem] font-medium text-[#D7E2EA] transition-opacity hover:opacity-70 min-[380px]:text-xl sm:text-2xl md:text-3xl"
        >
          <Mail className="h-6 w-6 flex-shrink-0 sm:h-8 sm:w-8" />
          avvarugoutham07@gmail.com
        </a>
        <a
          href="https://wa.me/9663654496"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-[1.05rem] font-medium text-[#D7E2EA] transition-opacity hover:opacity-70 min-[380px]:text-xl sm:text-2xl md:text-3xl"
        >
          <Phone className="h-6 w-6 flex-shrink-0 sm:h-8 sm:w-8" />
          +91 96636 54496
        </a>
      </div>

      <p className="mt-auto pt-16 sm:pt-20 text-center text-sm text-[#D7E2EA]/40">
        (c) 2026 All rights reserved. Built with passion and code.
      </p>
    </section>
  )
}
