import Image from "next/image";
import AnimatedTitle from "../animated-title";
import SiteFooter from "../site-footer";
import SiteNavbar from "../site-navbar";

const contactCards = [
  {
    label: "Email",
    value: "info@prestigecleaning.com",
    href: "mailto:info@prestigecleaning.com",
  },
  {
    label: "Phone",
    value: "+1 (555) 014-8832",
    href: "tel:+15550148832",
  },
  {
    label: "Hours",
    value: "Mon - Sat, 8:00 AM - 7:00 PM",
    href: "#contact-form",
  },
];

const serviceOptions = [
  "Commercial Cleaning",
  "Regular Cleaning",
  "Kitchen Cleaning",
  "Deep Cleaning",
  "Move-In Cleaning",
  "Custom Cleaning Plan",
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

export default function ContactPage() {
  return (
    <main className="bg-white text-[#111111]">
      <SiteNavbar />

      <section className="relative mx-auto grid max-w-[1140px] gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex rounded-full bg-[#f5f8df] px-4 py-2 text-[10px] font-black uppercase text-[#111111]">
            Contact Prestige Cleaning
          </p>
          <h1 className="hero-title-depth text-[42px] font-black uppercase leading-[0.95] tracking-normal sm:text-7xl lg:text-[104px]">
            Let&apos;s
            <br />
            <span className="font-light italic normal-case">Plan</span> Your
            <br />
            Clean
          </h1>
          <p className="mt-6 max-w-xl text-sm font-medium leading-6 text-gray-500 sm:text-base">
            Tell us what needs attention and when you need it handled. We will
            help choose the right service, schedule, and checklist for your
            home, rental, or business.
          </p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[380px] lg:max-w-[500px]">
          <Image
            alt="Cleaning supplies"
            className="select-none object-contain drop-shadow-[0_34px_28px_rgba(0,0,0,0.22)]"
            fill
            priority
            sizes="(min-width: 1024px) 500px, 100vw"
            src="/contact.png"
          />
        </div>
      </section>

      <section className="bg-[#f6f6f6] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1140px] gap-8 px-4 sm:px-6 md:grid-cols-1 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <AnimatedTitle className="mb-8">
              Contact
              <br />
              <span className="font-light italic normal-case">Details</span>
            </AnimatedTitle>
            <div className="space-y-4">
              {contactCards.map((card) => (
                <a
                  className="group flex items-center justify-between rounded-3xl border border-black/5 bg-white p-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] transition hover:-translate-y-1 sm:p-6"
                  href={card.href}
                  key={card.label}
                >
                  <span>
                    <span className="block text-[10px] font-black uppercase text-gray-400">
                      {card.label}
                    </span>
                    <span className="mt-2 block text-xs font-black uppercase text-[#111111] sm:text-sm">
                      {card.value}
                    </span>
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f8df] transition group-hover:bg-[#d1e231]">
                    <ArrowIcon className="h-4 w-4 -rotate-45" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form
            className="rounded-[32px] border border-black/5 bg-white p-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] sm:p-10"
            id="contact-form"
          >
            <div className="mb-8 flex items-start justify-between gap-6">
              <div>
                <p className="text-[10px] font-black uppercase text-[#d1e231]">
                  Request a quote
                </p>
                <h2 className="mt-3 text-3xl font-black uppercase leading-none sm:text-5xl">
                  Tell us the details.
                </h2>
              </div>
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d1e231] md:flex">
                <ArrowIcon className="h-5 w-5 -rotate-45" />
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase text-gray-400">
                  Name
                </span>
                <input
                  className="w-full rounded-full border border-gray-100 bg-gray-50 px-5 py-4 text-sm font-medium outline-none transition focus:border-[#d1e231] focus:bg-white"
                  placeholder="Your name"
                  type="text"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase text-gray-400">
                  Phone
                </span>
                <input
                  className="w-full rounded-full border border-gray-100 bg-gray-50 px-5 py-4 text-sm font-medium outline-none transition focus:border-[#d1e231] focus:bg-white"
                  placeholder="Phone number"
                  type="tel"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-[10px] font-black uppercase text-gray-400">
                  Email
                </span>
                <input
                  className="w-full rounded-full border border-gray-100 bg-gray-50 px-5 py-4 text-sm font-medium outline-none transition focus:border-[#d1e231] focus:bg-white"
                  placeholder="Email address"
                  type="email"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-[10px] font-black uppercase text-gray-400">
                  Service
                </span>
                <select className="w-full rounded-full border border-gray-100 bg-gray-50 px-5 py-4 text-sm font-medium outline-none transition focus:border-[#d1e231] focus:bg-white">
                  {serviceOptions.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-[10px] font-black uppercase text-gray-400">
                  Message
                </span>
                <textarea
                  className="min-h-36 w-full resize-none rounded-[28px] border border-gray-100 bg-gray-50 px-5 py-4 text-sm font-medium outline-none transition focus:border-[#d1e231] focus:bg-white"
                  placeholder="Rooms, timing, special requests, or property details"
                />
              </label>
            </div>

            <button
              className="mt-6 w-full rounded-full bg-[#d1e231] px-8 py-4 text-[11px] font-black uppercase text-black transition hover:brightness-105"
              type="button"
            >
              Send Request
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
