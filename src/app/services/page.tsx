import Image from "next/image";
import Link from "next/link";
import AnimatedTitle from "../animated-title";
import SiteFooter from "../site-footer";
import SiteNavbar from "../site-navbar";

const services = [
  {
    title: "Commercial Cleaning",
    text: "Daily and weekly upkeep for offices, studios, shops, and business spaces.",
  },
  {
    title: "Regular Cleaning",
    text: "Recurring home cleaning that keeps everyday rooms fresh, calm, and reset.",
  },
  {
    title: "Kitchen Cleaning",
    text: "Counters, sinks, appliances, backsplashes, cabinet fronts, and floor care.",
  },
  {
    title: "Deep Cleaning",
    text: "A detail-heavy clean for built-up dust, corners, fixtures, and surfaces.",
  },
  {
    title: "Move-In Cleaning",
    text: "Prepare a new home with sanitized kitchens, bathrooms, floors, and shelves.",
  },
  {
    title: "Move-Out Cleaning",
    text: "Leave rentals and sold homes photo-ready with a complete final clean.",
  },
  {
    title: "Apartment Cleaning",
    text: "Efficient cleaning for compact homes, shared spaces, and city apartments.",
  },
  {
    title: "Residential Cleaning",
    text: "Flexible household cleaning for bedrooms, living areas, baths, and kitchens.",
  },
  {
    title: "Office Cleaning",
    text: "Workstation, meeting room, restroom, and common area cleaning for teams.",
  },
  {
    title: "Post-Construction Cleaning",
    text: "Dust, debris, adhesive marks, and surface residue removed after projects.",
  },
  {
    title: "Window Cleaning",
    text: "Interior glass, frames, sills, tracks, and streak-free finishing touches.",
  },
  {
    title: "Carpet Cleaning",
    text: "Refresh high-traffic carpet areas with targeted stain and odor attention.",
  },
  {
    title: "Floor Cleaning",
    text: "Vacuuming, mopping, edge care, and surface-appropriate floor treatment.",
  },
  {
    title: "Bathroom Cleaning",
    text: "Showers, tubs, toilets, mirrors, vanities, tile, and fixture sanitation.",
  },
  {
    title: "Bedroom Cleaning",
    text: "Dusting, surface care, floors, mirrors, and tidy room reset service.",
  },
  {
    title: "Living Room Cleaning",
    text: "Furniture dusting, floors, tables, shelves, electronics, and common surfaces.",
  },
  {
    title: "Vacation Rental Cleaning",
    text: "Turnover cleaning for short-stay properties, guest-ready and checklist-led.",
  },
  {
    title: "Airbnb Cleaning",
    text: "Fast, reliable reset service for hosts between guest reservations.",
  },
  {
    title: "Retail Store Cleaning",
    text: "Customer-facing floors, displays, fitting areas, counters, and back rooms.",
  },
  {
    title: "Restaurant Cleaning",
    text: "Front-of-house, dining, restroom, and non-production zone cleaning support.",
  },
  {
    title: "School Cleaning",
    text: "Classrooms, hallways, restrooms, desks, and high-touch shared areas.",
  },
  {
    title: "Medical Office Cleaning",
    text: "Careful non-clinical cleaning for waiting rooms, offices, and restrooms.",
  },
  {
    title: "Gym Cleaning",
    text: "Equipment surfaces, locker spaces, mirrors, floors, and touchpoint cleaning.",
  },
  {
    title: "Event Cleanup",
    text: "Before-and-after cleaning for gatherings, private events, and business functions.",
  },
  {
    title: "Green Cleaning",
    text: "Eco-conscious product options for homes and workplaces that prefer them.",
  },
  {
    title: "Disinfection Service",
    text: "High-touch surface sanitation for doors, switches, handles, desks, and rails.",
  },
  {
    title: "Laundry Add-On",
    text: "Optional linen and towel support for homes, rentals, and guest spaces.",
  },
  {
    title: "Garage Cleaning",
    text: "Sweep-outs, cobweb removal, surface dusting, and storage-zone refreshes.",
  },
  {
    title: "Patio Cleaning",
    text: "Outdoor seating, hard surfaces, entry areas, and light debris clearing.",
  },
  {
    title: "Custom Cleaning Plan",
    text: "A tailored checklist for spaces with unique routines, materials, or priorities.",
  },
];

const serviceRows = [
  services.slice(0, 10),
  services.slice(10, 20),
  services.slice(20, 30),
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

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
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

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  return (
    <article className="group w-[280px] shrink-0 rounded-3xl border border-black/5 bg-white p-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_50px_-16px_rgba(0,0,0,0.18)] sm:w-[330px]">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-[10px] font-black uppercase text-gray-400">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f8df] text-[#111111] transition group-hover:bg-[#d1e231]">
          <CheckIcon />
        </span>
      </div>
      <h2 className="text-xl font-black uppercase leading-tight tracking-normal">
        {service.title}
      </h2>
      <p className="mt-4 text-sm font-medium leading-6 text-gray-500">
        {service.text}
      </p>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <main className="bg-white text-[#111111]">
      <SiteNavbar />

      <section className="relative mx-auto grid max-w-[1140px] gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <h1 className="hero-title-depth text-[42px] font-black uppercase leading-[0.95] tracking-normal sm:text-7xl lg:text-[104px]">
            Services
            <br />
            <span className="font-light italic normal-case">Built</span> For
            <br />
            Every Space
          </h1>
          <p className="mt-6 max-w-xl text-sm font-medium leading-6 text-gray-500 sm:text-base">
            Choose a one-time reset, recurring plan, specialized cleaning, or a
            custom checklist. Every service keeps the same Prestige standard:
            careful, crisp, and easy to book.
          </p>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:max-w-[520px]">
          <Image
            src="/service.png"
            alt="Cleaning supplies"
            fill
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="select-none object-contain drop-shadow-[0_34px_28px_rgba(0,0,0,0.22)]"
          />
        </div>
      </section>

      <section className="bg-[#f6f6f6] py-16 sm:py-24">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <AnimatedTitle className="max-w-3xl">
              All Cleaning
              <br />
              <span className="font-light italic normal-case">Services</span>
            </AnimatedTitle>
            <p className="max-w-sm text-[11px] font-bold uppercase leading-relaxed text-gray-400">
              Browse the complete service menu and pick the right fit for your
              space, schedule, and level of detail.
            </p>
          </div>

          <div className="service-marquee-wrap space-y-5">
            {serviceRows.map((row, rowIndex) => (
              <div
                className="service-marquee overflow-hidden"
                key={row.map((service) => service.title).join("-")}
              >
                <div
                  className={`flex w-max gap-5 ${
                    rowIndex % 2 === 1
                      ? "service-marquee-track-reverse"
                      : "service-marquee-track"
                  }`}
                >
                  {[...row, ...row].map((service, index) => (
                    <ServiceCard
                      index={(rowIndex * 10 + (index % row.length))}
                      key={`${service.title}-${index}`}
                      service={service}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[32px] bg-black p-8 text-white sm:p-12 md:flex-row md:items-center">
          <div>
            <p className="mb-4 text-[10px] font-black uppercase text-[#d1e231]">
              Ready to schedule?
            </p>
            <h2 className="max-w-2xl text-3xl font-black uppercase leading-none sm:text-5xl">
              Get the right cleaning plan for your space.
            </h2>
          </div>
          <Link
            className="flex shrink-0 items-center gap-3 rounded-full bg-[#d1e231] px-7 py-4 text-[11px] font-black uppercase text-black transition hover:brightness-105"
            href="/contact"
          >
            Contact Us
            <ArrowIcon className="h-4 w-4 -rotate-45" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
