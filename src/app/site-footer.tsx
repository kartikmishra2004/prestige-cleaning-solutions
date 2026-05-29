import Image from "next/image";

const socialLinks = [
  { label: "Facebook", short: "fb" },
  { label: "Instagram", short: "ig" },
  { label: "TikTok", short: "tk" },
  { label: "WhatsApp", short: "wa" },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-black pt-10 text-white sm:pt-14">
      <div className="relative z-10 mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
          <div className="h-px flex-1 bg-white/20" />
          <div className="flex gap-3">
            {socialLinks.map((item) => (
              <a
                aria-label={item.label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-[9px] font-black uppercase text-[#d1e231] transition hover:border-[#d1e231] hover:bg-[#d1e231] hover:text-black sm:h-10 sm:w-10 sm:text-[10px]"
                href="#"
                key={item.label}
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
              alt="Cleaning supplies footer"
              className="w-full object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.45)]"
              height={805}
              src="/footer.png"
              width={905}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
