import Image from "next/image";
import AnimatedTitle from "./animated-title";
import CleaningVideo from "./cleaning-video";
import CountUp from "./count-up";
import DatePicker from "./date-picker";
import HeroParallaxImage from "./hero-parallax-image";
import ServiceSelect from "./service-select";
import TestimonialsSection from "./testimonials-section";

const lime = "bg-[#d1e231]";

const workItems = [
  {
    number: "01",
    title: "Commercial Cleaning",
    src: "/commercial.jpg",
    span: "md:col-span-4",
  },
  {
    number: "02",
    title: "Regular Cleaning",
    src: "/regular.jpg",
    span: "md:col-span-8",
  },
  {
    number: "03",
    title: "Kitchen Cleaning",
    src: "/kitchen.jpg",
    span: "md:col-span-8",
  },
];

const plans = [
  { name: "Residential", price: "$49", icon: "home" },
  { name: "Apartment", price: "$69", icon: "building" },
  { name: "Commercial", price: "$79", icon: "building" },
];

const socialLinks = [
  { label: "Facebook", short: "fb" },
  { label: "Instagram", short: "ig" },
  { label: "TikTok", short: "tk" },
  { label: "WhatsApp", short: "wa" },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M14 5l7 7m0 0l-7 7m7-7H3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function StarIcon({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 fill-current ${muted ? "text-gray-200" : ""}`}
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mr-3 h-3.5 w-3.5 text-[#111111]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 13l4 4L19 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  );
}

function BuildingIcon({ type }: { type: string }) {
  if (type === "home") {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <AnimatedTitle className={className}>{children}</AnimatedTitle>;
}

export default function Home() {
  return (
    <main className="bg-white text-[#111111]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between px-4 py-3 sm:px-6 sm:py-5">
          <a className="text-base font-black uppercase tracking-normal sm:text-xl" href="#">
            {"<PC/>"}
          </a>
          <nav className="hidden items-center gap-10 text-[11px] font-bold uppercase text-gray-400 md:flex">
            <a className="text-[#111111]" href="#">
              Home
            </a>
            <a className="transition-colors hover:text-[#111111]" href="#work">
              Services
            </a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              aria-label="Open contact"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition hover:bg-gray-50 sm:h-10 sm:w-10"
              href="#contact"
            >
              <ArrowIcon className="h-4 w-4 -rotate-45" />
            </a>
            <a
              className={`${lime} rounded-full px-5 py-2 text-[10px] font-extrabold uppercase transition hover:brightness-105 sm:px-7 sm:py-2.5 sm:text-[11px]`}
              href="#contact"
            >
              Contact Us
            </a>
          </div>
        </div>
      </header>

      <section className="relative mx-auto min-h-[430px] max-w-[1140px] overflow-visible px-4 pb-8 pt-7 sm:min-h-[610px] sm:px-6 sm:pb-14 sm:pt-10 md:min-h-[560px] lg:min-h-[610px]">
        <h1 className="hero-title-depth relative z-10 text-[39px] font-black uppercase leading-[0.95] tracking-normal sm:text-7xl md:text-[82px] lg:text-[108px]">
          Prestige{" "}
          <span className="font-light italic normal-case">Cleaning</span>
          <br />
          Solution
        </h1>
        <HeroParallaxImage
          className="pointer-events-none absolute left-[12%] top-[112px] z-20 hidden h-[520px] w-[760px] lg:block xl:left-[14%] xl:top-[112px] xl:h-[548px] xl:w-[800px]"
          imageClassName="select-none object-contain drop-shadow-[0_34px_28px_rgba(0,0,0,0.22)]"
          sizes="800px"
        />

        <HeroParallaxImage
          className="relative z-20 mx-auto mt-3 aspect-square max-w-[290px] sm:mt-6 sm:max-w-[620px] md:max-w-[500px] lg:hidden"
          imageClassName="object-contain drop-shadow-[0_28px_32px_rgba(0,0,0,0.22)]"
          sizes="100vw"
        />

        <div className="relative z-30 mt-3 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-8 lg:mt-0 lg:block">
          <div className="flex items-center gap-5 lg:absolute lg:left-8 lg:top-[86px] lg:flex-col lg:items-center lg:gap-5 xl:left-10">
            <a
              aria-label="Watch video"
              className={`${lime} flex h-12 w-12 items-center justify-center rounded-full shadow-[0_0_0_12px_rgba(209,226,49,0.18)] transition-transform hover:scale-105`}
              href="#services-video"
            >
              <PlayIcon className="h-6 w-6" />
            </a>
            <span className="block min-w-[72px] text-center text-[12px] font-medium leading-none text-gray-500">
              Watch Video
            </span>
          </div>

          <div className="relative max-w-[230px] lg:absolute lg:right-[78px] lg:top-[-4px] xl:right-[98px]">
            <span className="pointer-events-none select-none absolute -left-9 -top-14 -z-10 font-serif text-[150px] leading-none text-gray-100">
              &ldquo;
            </span>
            <p className="text-sm font-medium uppercase leading-snug text-[#111111] sm:text-base">
              Best cleaning services for your business and house.
            </p>
          </div>

          <div className="lg:absolute lg:right-[118px] lg:top-[130px] xl:right-[144px]">
            <div className="inline-flex flex-col">
              <div className="mb-1 flex items-center gap-3">
                <span className="text-3xl font-black leading-none">4.5</span>
                <div className="flex gap-1 text-yellow-400">
                  {[0, 1, 2, 3, 4].map((item) => (
                    <StarIcon key={item} />
                  ))}
                </div>
              </div>
              <p className="text-[11px] font-medium text-[#111111]">
                326k Total Review
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-30 mx-auto mb-20 mt-8 max-w-[1140px] px-4 sm:mb-32 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20">
        <div className="flex flex-col items-center rounded-[10px] border border-gray-200 bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.04)] sm:p-4 md:flex-row md:p-3 lg:p-4">
          <div className="px-4 py-3 sm:px-10 sm:py-4 md:px-4 md:py-2 lg:px-10 lg:py-4">
            <h3 className="text-base font-black uppercase sm:text-xl md:text-sm lg:text-xl">
              Get Our Service
            </h3>
          </div>
          <div className="flex w-full flex-1 flex-col gap-3 sm:gap-6 md:flex-row md:items-center md:justify-center md:gap-2 lg:gap-6">
            <div className="w-full px-1 py-1 sm:px-8 sm:py-2 md:w-1/2 md:px-2 md:py-1 lg:px-8 lg:py-2">
              <ServiceSelect />
            </div>
            <div className="w-full px-1 py-1 sm:px-8 sm:py-2 md:w-1/2 md:px-2 md:py-1 lg:px-8 lg:py-2">
              <DatePicker />
            </div>
          </div>
          <button
            className={`${lime} mt-3 w-full rounded-full px-8 py-4 text-[10px] font-black uppercase transition hover:brightness-105 sm:mt-4 sm:px-12 sm:py-5 sm:text-[11px] md:ml-2 md:mt-0 md:w-auto md:px-6 md:py-3 md:text-[10px] lg:ml-4 lg:px-12 lg:py-5 lg:text-[11px]`}
          >
            See Details
          </button>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-10 flex flex-col items-start justify-between gap-5 sm:mb-16 sm:gap-6 md:flex-row">
          <SectionTitle>
            Our <span className="font-light italic normal-case">Work</span>
            <br />
            That we do
          </SectionTitle>
          <p className="max-w-sm text-[11px] font-bold uppercase leading-relaxed text-gray-400">
            Discover the joy of a pristine space with SupremeShine Cleaning
            Services. Contact us today to schedule your cleaning appointment and
            experience.
          </p>
        </div>
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          {workItems.map((item) => (
            <article key={item.title} className={`${item.span} flex flex-col`}>
              <div className="relative mb-4 h-[230px] overflow-hidden rounded-3xl sm:mb-6 sm:h-[320px] sm:rounded-[32px] lg:h-[400px]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="object-cover select-none hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-[10px] font-black uppercase text-gray-400">
                <span className="text-[#111111]">{item.number}/</span>{" "}
                {item.title}
              </p>
            </article>
          ))}
          <div className="flex h-[230px] flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm sm:h-[320px] sm:rounded-[32px] sm:p-10 md:col-span-4 lg:h-[400px] lg:p-12">
            <h3 className="mb-6 text-xl font-black uppercase leading-tight tracking-normal sm:mb-8 sm:text-2xl">
              25+ Services You
              <br />
              Can Explore
            </h3>
            <a
              aria-label="Explore services"
              className={`${lime} flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110 sm:h-16 sm:w-16`}
              href="#pricing"
            >
              <ArrowIcon className="h-5 w-5 -rotate-45" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f6f6] py-16 sm:py-32">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="mb-10 text-center sm:mb-16">
            <AnimatedTitle className="leading-[1.12] text-black md:text-[54px] lg:text-[64px]">
              Top Choice For
              <br />
              <span className="font-light italic normal-case">Cleaning</span>{" "}
              Services
            </AnimatedTitle>
          </div>

          <div className="space-y-0">
            <div className="grid min-h-[120px] grid-cols-1 items-center gap-5 border-b border-[#dddddd] py-5 sm:min-h-[148px] sm:gap-8 md:grid-cols-[210px_1fr_230px]">
              <div>
                <h3 className="text-4xl font-black leading-none text-black sm:text-5xl">
                  <CountUp end={5500} suffix="+" />
                </h3>
                <p className="mt-2 text-sm font-normal text-[#555555] sm:mt-4 sm:text-lg">
                  Project Completed
                </p>
              </div>
              <p className="mx-auto max-w-[300px] text-center text-xs font-normal leading-5 text-[#666666] sm:text-sm">
                Discover the joy of a pristine space with SupremeShine Cleaning
                Services
              </p>
              <div className="relative h-[92px] overflow-hidden rounded-md shadow-sm sm:h-[122px]">
                <Image
                  src="/kitchen.jpg"
                  alt="Cleaner by kitchen sink"
                  fill
                  sizes="230px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid min-h-[120px] grid-cols-1 items-center gap-5 border-b border-[#dddddd] py-5 sm:min-h-[148px] sm:gap-8 md:grid-cols-[210px_1fr_230px]">
              <div>
                <h3 className="text-4xl font-black leading-none text-black sm:text-5xl">
                  <CountUp end={99} suffix="%" />
                </h3>
                <p className="mt-2 text-sm font-normal text-[#555555] sm:mt-4 sm:text-lg">
                  Satisfied Customer
                </p>
              </div>
              <div />
              <div className="flex justify-start md:justify-end">
                <a
                  aria-label="View customer stories"
                  className={`${lime} flex h-10 w-10 items-center justify-center rounded-full transition hover:brightness-105 sm:h-12 sm:w-12`}
                  href="#testimonials"
                >
                  <ArrowIcon className="h-5 w-5 -rotate-45" />
                </a>
              </div>
            </div>

            <div className="grid min-h-[120px] grid-cols-1 items-center gap-5 py-5 sm:min-h-[148px] sm:gap-8 md:grid-cols-[230px_1fr_210px]">
              <div className="relative h-[92px] overflow-hidden rounded-md shadow-sm sm:h-[122px]">
                <Image
                  src="/regular.jpg"
                  alt="Cleaner mopping a living room"
                  fill
                  sizes="230px"
                  className="object-cover"
                />
              </div>
              <p className="mx-auto max-w-[310px] text-center text-xs font-normal leading-5 text-[#666666] sm:text-sm">
                Our commitment to excellence can make. Join countless satisfied
                clients.
              </p>
              <div className="text-left md:text-right">
                <h3 className="text-4xl font-black leading-none text-black sm:text-5xl">
                  <CountUp end={80} suffix="+" />
                </h3>
                <p className="mt-2 text-sm font-normal text-[#555555] sm:mt-4 sm:text-lg">
                  Expert cleaner
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-32">
        <div className="mb-10 text-center sm:mb-20">
          <SectionTitle className="md:text-6xl">
            Best{" "}
            <span className="font-light italic normal-case">Pricing Plan</span>
          </SectionTitle>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className="flex h-full flex-col rounded-3xl border border-gray-100 bg-white p-7 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] sm:rounded-[40px] sm:p-10"
            >
              <div className="mb-8 flex items-center gap-3">
                <div className="rounded-xl bg-gray-50 p-2.5 text-gray-400">
                  <BuildingIcon type={plan.icon} />
                </div>
                <span className="text-[10px] font-black uppercase">
                  {plan.name}
                </span>
              </div>
              <div className="mb-10">
                <span className="text-4xl font-black tracking-normal sm:text-5xl">
                  {plan.price}
                </span>
                <span className="ml-1 text-[10px] font-black uppercase text-gray-400">
                  / Monthly
                </span>
              </div>
              <ul className="mb-12 flex-1 space-y-5">
                {[
                  "Monthly Cleaning",
                  "4 Working Hours Per Day",
                  "Full Space Observation",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center text-[10px] font-black uppercase text-gray-600"
                  >
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`${lime} w-full rounded-full px-8 py-4 text-[10px] font-black uppercase transition hover:brightness-105 sm:px-12 sm:py-5 sm:text-[11px]`}
              >
                Choose Package
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="services-video" className="mx-auto max-w-[1140px] px-4 py-14 text-center sm:px-6 sm:py-20">
        <SectionTitle className="mb-10 sm:mb-20">
          Our Best{" "}
          <span className="font-light italic normal-case">Cleaning</span>
          <br />
          Services
        </SectionTitle>
        <CleaningVideo />
      </section>

      <TestimonialsSection />

      <footer id="contact" className="relative overflow-hidden bg-black pt-10 text-white sm:pt-14">
        <div className="relative z-10 mx-auto max-w-[1140px] px-4 sm:px-6">
          <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
            <div className="h-px flex-1 bg-white/20" />
            <div className="flex gap-3">
              {socialLinks.map((item) => (
                <a
                  aria-label={item.label}
                  key={item.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-[9px] font-black uppercase text-[#d1e231] transition hover:border-[#d1e231] hover:bg-[#d1e231] hover:text-black sm:h-10 sm:w-10 sm:text-[10px]"
                  href="#"
                >
                  {item.short}
                </a>
              ))}
            </div>
            <div className="h-px flex-1 bg-white/20" />
          </div>
          <div className="relative z-20 mb-8 grid items-center gap-8 md:grid-cols-[1fr_1.1fr_1fr]">
            <h3 className="text-3xl font-black uppercase tracking-normal sm:text-5xl">
              Prestige
            </h3>
            <p className="text-center text-[11px] font-medium uppercase text-gray-400">
              <span>Cleaning. All rights reserved</span>
            </p>
            <p className="text-[11px] font-medium uppercase text-gray-400 md:text-right">
              <span className="font-black text-[#d1e231]">
                info@prestigecleaning.com
              </span>
            </p>
          </div>
          <div className="flex min-h-[210px] justify-center sm:min-h-[315px] md:min-h-[370px]">
            <h2 className="pointer-events-none z-0 select-none text-center text-[14vw] font-semibold uppercase leading-none tracking-normal text-white">
              Cleaning
            </h2>
            <div className="absolute bottom-[-2px] left-1/2 z-10 w-[58%] max-w-[430px] -translate-x-1/2 sm:max-w-[500px] md:bottom-[-40px] md:max-w-[560px]">
              <Image
                src="/footer.png"
                alt="Cleaning supplies footer"
                width={905}
                height={805}
                className="w-full object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
