"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { FadeIn } from "@/components/fade-in"

const projects = [
  {
    number: "01",
    category: "Launch Build",
    name: "Optics Club Website",
    metric: "+38% inquiry rate",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=820&fit=crop&auto=format",
    tone: "#9CB8D2",
  },
  {
    number: "02",
    category: "Commerce",
    name: "E-Commerce Platform",
    metric: "2.1s first load",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=820&fit=crop&auto=format",
    tone: "#D6A37E",
  },
  {
    number: "03",
    category: "Automation",
    name: "AI Workflow Suite",
    metric: "14 hrs saved weekly",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=820&fit=crop&auto=format",
    tone: "#B7D7C2",
  },
  {
    number: "04",
    category: "Product",
    name: "Scanner App",
    metric: "4-step flow",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=820&fit=crop&auto=format",
    tone: "#D9D6A8",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"])
  const contentY = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -18])

  return (
    <motion.article
      ref={cardRef}
      className="group grid overflow-hidden rounded-[22px] border border-white/14 bg-[#101318] shadow-[0_24px_80px_rgba(0,0,0,0.34)] sm:rounded-[28px] md:min-h-[74svh] md:grid-cols-[0.9fr_1.1fr]"
      initial={{ opacity: 0, y: 54, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.24, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
      style={{ contentVisibility: "auto", containIntrinsicSize: "760px" }}
    >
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
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase text-white/68 transition duration-300 hover:text-white"
          >
            Build something like this
            <ArrowUpRight size={16} className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="relative min-h-[220px] overflow-hidden sm:min-h-[280px] md:min-h-[520px]"
        style={{ y: imageY }}
      >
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
