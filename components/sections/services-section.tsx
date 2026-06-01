"use client"

import { FadeIn } from "@/components/fade-in"

const services = [
  {
    number: "01",
    name: "Web Development",
    description: "Building modern, responsive websites and web applications using React, Next.js, and cutting-edge technologies that deliver exceptional user experiences."
  },
  {
    number: "02",
    name: "Mobile Apps",
    description: "Creating cross-platform mobile applications with seamless functionality, from Android apps to progressive web apps that work everywhere."
  },
  {
    number: "03",
    name: "E-Commerce Solutions",
    description: "Developing complete e-commerce platforms with secure payments, inventory management, and social media integration for maximum reach."
  },
  {
    number: "04",
    name: "AI & Automation",
    description: "Implementing intelligent automation workflows with n8n, AI agents, and custom integrations that streamline business processes and save time."
  },
  {
    number: "05",
    name: "UI/UX Design",
    description: "Crafting beautiful, intuitive interfaces with attention to typography, layout, and user experience that convert visitors into customers."
  }
]

export function ServicesSection() {
  return (
    <section 
      id="services"
      className="bg-white rounded-t-[30px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2 
          className="text-[#0C0C0C] font-black uppercase text-center mb-10 text-[3.15rem] leading-none sm:mb-20 sm:text-[12vw] md:mb-28 md:text-[160px]"
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {services.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div 
              className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8 sm:py-10 md:gap-12 md:py-12"
              style={{ borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }}
            >
              <span 
                className="text-[#0C0C0C] font-black flex-shrink-0 text-[3.3rem] leading-[0.8] sm:text-[10vw] md:text-[140px]"
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-2 sm:pt-4">
                <h3 
                  className="text-[#0C0C0C] font-medium uppercase text-[1.12rem] leading-tight sm:text-[2.2vw] md:text-[2.1rem]"
                >
                  {service.name}
                </h3>
                <p 
                  className="text-[#0C0C0C]/60 font-light leading-relaxed max-w-2xl text-[0.92rem] sm:text-[1.6vw] md:text-[1.25rem]"
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
