import { TRUST_CHIPS } from "../data/siteData";

export function TrustBar() {
  return (
    <section
      aria-label="Quality and shipping highlights"
      className="bg-[#23284e] flex flex-col items-center overflow-hidden py-4 sm:py-[22px] px-4 sm:px-6 w-full"
    >
      <div className="flex flex-wrap justify-center gap-2 sm:gap-[14px] items-center max-w-[1320px]">
        {TRUST_CHIPS.map((chip) => (
          <div
            key={chip.label}
            className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.22)] flex gap-1.5 sm:gap-[8px] items-center px-3 sm:px-[16px] py-1.5 sm:py-[10px] rounded-[999px] shrink-0"
          >
            <img
              src={chip.icon}
              alt=""
              width={16}
              height={16}
              className="block shrink-0 size-[14px] sm:size-[16px]"
            />
            <span className="font-semibold leading-[1.4] text-[12px] sm:text-[14px] text-white whitespace-nowrap">
              {chip.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
