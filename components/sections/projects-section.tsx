"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const projects = [
  {
    number: "01",
    category: "Brand Experience",
    name: "Florabelle Gifts",
    metric: "Curated gifting",
    description:
      "A premium gifting and floral experience for Hyderabad, blending elegant arrangements, surprise boxes, and culture-rich presentation into a memorable online storefront.",
    tags: ["Next.js", "E-commerce", "Brand Design"],
    image: "https://image.thum.io/get/width/1200/crop/1200/https://florabelle-gifts.vercel.app/",
    link: "https://florabelle-gifts.vercel.app/",
    tone: "#F4C48A",
  },
  {
    number: "02",
    category: "Personal Branding",
    name: "Resume Site Sample",
    metric: "Clean storytelling",
    description:
      "A polished, modern resume website that turns personal achievements into a crisp digital narrative for recruiters and clients.",
    tags: ["React", "Portfolio", "UI/UX"],
    image: "/project-2.png",
    link: "https://resume-site-sample.vercel.app/",
    tone: "#9CB8D2",
  },
  {
    number: "03",
    category: "Creative Portfolio",
    name: "# Selene Yu's",
    metric: "Visual-first presence",
    description:
      "A high-impact portfolio experience designed to showcase work with bold visuals, smooth motion, and a refined digital identity.",
    tags: ["Next.js", "Animation", "Personal Brand"],
    image: "/project-3.png",
    link: "https://goutham-avvaru-portfolio.vercel.app/",
    tone: "#B7D7C2",
  },
  {
    number: "04",
    category: "Flagship Launch",
    name: "Karthikeya",
    metric: "Premium showcase",
    description:
      "A bold digital showcase experience built to present a flagship brand with polished storytelling, refined visuals, and a high-conversion landing experience.",
    tags: ["Next.js", "Launch Site", "Brand Story"],
    image: "https://image.thum.io/get/width/1200/crop/1200/https://karthikeya-site.vercel.app/",
    link: "https://karthikeya-site.vercel.app/",
    tone: "#D4AF37",
    accent: "gold" as const,
  },
  {
    number: "05",
    category: "Finance Content",
    name: "Finverse Blog",
    metric: "Insightful content",
    description:
      "A finance-focused blog that turns complex market ideas into accessible, search-friendly content for curious readers and aspiring investors.",
    tags: ["Blog", "SEO", "Finance"],
    image: "https://image.thum.io/get/width/1200/crop/1200/https://www.finverse.blog/",
    link: "https://www.finverse.blog/",
    tone: "#D9D6A8",
  },
  {
    number: "06",
    category: "Lifestyle Commerce",
    name: "HHAY Store",
    metric: "Bag collection",
    description:
      "A modern bag collection storefront crafted to highlight premium accessories with a clean browsing experience and elegant product presentation.",
    tags: ["E-commerce", "Storefront", "Lifestyle"],
    image: "https://image.thum.io/get/width/1200/crop/1200/https://hhay-site.vercel.app/",
    link: "https://hhay-site.vercel.app/",
    tone: "#D6A37E",
  },
]

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const cardRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"])
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -18])

  const accentClasses =
    project.accent === "gold"
      ? "border-[#D4AF37]/60 bg-[linear-gradient(135deg,rgba(212,175,55,0.16),rgba(16,19,24,1))] shadow-[0_0_0_1px_rgba(212,175,55,0.35),0_24px_80px_rgba(0,0,0,0.34)]"
      : "border-white/14 bg-[#101318] shadow-[0_24px_80px_rgba(0,0,0,0.34)]"

  return (
    <motion.article
      ref={cardRef}
      className={`group relative grid overflow-hidden rounded-[22px] border sm:rounded-[28px] md:min-h-[74svh] md:grid-cols-[0.95fr_1.05fr] ${accentClasses}`}
      initial={{ opacity: 0, y: 54, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.24, margin: "-10% 0px -10% 0px" }}
      whileHover={{ y: -8, scale: 1.01, transition: { duration: 0.2, ease: "easeOut" } }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
      style={{ contentVisibility: "auto", containIntrinsicSize: "760px" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/12 via-white/0 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

      <motion.div
        className="flex min-h-[260px] flex-col justify-between p-5 sm:min-h-[360px] sm:p-7 md:min-h-[520px] md:p-9"
        style={{ y: contentY }}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="hero-heading text-[3.7rem] font-black leading-none sm:text-[7rem]">
            {project.number}
          </span>
          <span
            className="rounded-full px-3 py-1.5 text-[0.68rem] font-black uppercase text-[#080B0F]"
            style={{ backgroundColor: project.tone }}
          >
            {project.metric}
          </span>
        </div>

        <div>
          <p className="mb-2 text-xs font-black uppercase text-white/45">{project.category}</p>
          <h3 className="max-w-xl text-[2.15rem] font-black uppercase leading-[0.95] text-[#D7E2EA] sm:text-6xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/65">
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase text-white/68 transition duration-300 hover:text-white"
          >
            Visit project
            <ArrowUpRight size={16} className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="relative min-h-[220px] overflow-hidden sm:min-h-[280px] md:min-h-[520px]"
        style={{ y: imageY }}
      >
        <motion.div whileHover={{ scale: 1.04, rotate: -0.6 }} transition={{ duration: 0.35 }} className="absolute inset-0">
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            className="object-cover"
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 620px"
            priority={index === 0}
          />
        </motion.div>
      </motion.div>
    </motion.article>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-8 rounded-t-[30px] bg-[#0C0C0C] px-5 py-16 sm:-mt-10 sm:px-8 sm:py-24 md:rounded-t-[36px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={34}>
          <div className="mb-10 flex items-end justify-between gap-5 sm:mb-16 md:mb-20">
            <h2 className="hero-heading text-[3.25rem] font-black uppercase leading-none sm:text-[8vw] md:text-[7.4rem]">
              Projects
            </h2>
            <p className="hidden max-w-xs text-right text-sm font-medium uppercase leading-snug text-white/48 md:block">
              Each build is shown clearly, with smooth motion that keeps the work readable.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-5 sm:gap-8 md:gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
