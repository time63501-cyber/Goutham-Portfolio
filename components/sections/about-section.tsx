import Image from "next/image"
import { ContactButton } from "@/components/contact-button"

export function AboutSection() {
  return (
    <section 
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-6 min-[390px]:px-7 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative overflow-hidden"
    >
      <div className="absolute top-[4%] left-[1%] hidden sm:block sm:left-[2%] md:left-[4%]">
        <div className="relative w-[120px] sm:w-[160px] md:w-[210px] aspect-square">
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt=""
            fill
            className="object-contain"
            loading="lazy"
          />
        </div>
      </div>

      <div className="absolute bottom-[8%] left-[3%] hidden sm:block sm:left-[6%] md:left-[10%]">
        <div className="relative w-[100px] sm:w-[140px] md:w-[180px] aspect-square">
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt=""
            fill
            className="object-contain"
            loading="lazy"
          />
        </div>
      </div>

      <div className="absolute top-[4%] right-[1%] hidden sm:block sm:right-[2%] md:right-[4%]">
        <div className="relative w-[120px] sm:w-[160px] md:w-[210px] aspect-square">
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt=""
            fill
            className="object-contain"
            loading="lazy"
          />
        </div>
      </div>

      <div className="absolute bottom-[8%] right-[3%] hidden sm:block sm:right-[6%] md:right-[10%]">
        <div className="relative w-[130px] sm:w-[170px] md:w-[220px] aspect-square">
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt=""
            fill
            className="object-contain"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex w-full max-w-[min(620px,100%)] flex-col items-center gap-8 sm:gap-14 md:gap-16 z-10">
        <h2 
          className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(2.85rem,14vw,4.3rem)] sm:text-[12vw] md:text-[160px]"
        >
          About me
        </h2>

        <p className="w-full text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] text-[0.94rem] min-[390px]:text-[1rem] sm:text-[1.1rem] md:text-[1.35rem]">
          With a passion for building exceptional web experiences, I specialize in full-stack development, automation, and AI integration. From sleek e-commerce platforms to intelligent automation workflows, I transform ideas into powerful digital solutions. Let&apos;s build something incredible together!
        </p>
      </div>

      <div className="mt-12 sm:mt-20 md:mt-24 z-10">
        <ContactButton />
      </div>
    </section>
  )
}
