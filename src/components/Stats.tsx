import { STATS } from "../data/siteData";

export function Stats() {
  return (
    <section
      id="stats"
      className="bg-gradient-to-r from-[#826897] to-[#403c6e] flex flex-col items-center px-6 lg:px-[120px] py-[72px] w-full"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] w-full max-w-[1200px]">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="backdrop-blur-[8px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.3)] flex flex-col gap-[6px] items-start px-[24px] py-[28px] rounded-[28px]"
          >
            <p className="font-extrabold leading-none text-[56px] xl:text-[72px] text-white tracking-[-1.8px]">
              {stat.value}
            </p>
            <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.85)] max-w-[230px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
