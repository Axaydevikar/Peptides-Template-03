import { assets } from "../assets";
import { COA_METRICS } from "../data/siteData";

type CoaSectionProps = {
  onOpenCoaModal: () => void;
};

export function CoaSection({ onOpenCoaModal }: CoaSectionProps) {
  return (
    <section
      id="coa"
      className="coa-section-bg flex flex-col gap-5 sm:gap-[24px] items-center overflow-hidden px-4 sm:px-8 lg:px-12 xl:px-[120px] py-14 sm:py-20 lg:py-[112px] w-full"
    >
      <p className="font-bold leading-[1.2] text-[#23284e] text-[12px] tracking-[1.44px] uppercase text-center">
        CURRENT LOT · LOT-RETA-02
      </p>

      <p className="font-extrabold leading-none text-[#403c6f] text-[clamp(3.75rem,17vw,12.5rem)] text-center tracking-[-0.03em]">
        99.63%
      </p>

      <p className="font-normal leading-[1.6] text-[#403c6e] text-[16px] sm:text-[18px] text-center max-w-[620px]">
        HPLC purity on the current Retatrutide lot, tested by an independent lab
        on Sep 26, 2026.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-[20px] w-full max-w-[1200px]">
        {COA_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="backdrop-blur-[8px] bg-[#403c6e] border border-[#826897] flex flex-col gap-[6px] items-start p-5 sm:p-[24px] rounded-[24px]"
          >
            <p className="font-bold leading-[1.2] text-[12px] text-white tracking-[1.44px] uppercase">
              {metric.label}
            </p>
            <p className="font-extrabold leading-[1.08] text-[28px] sm:text-[32px] xl:text-[40px] text-white tracking-[-0.6px]">
              {metric.value}
            </p>
            <p className="font-normal leading-[1.5] text-[14px] text-white">
              {metric.method}
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onOpenCoaModal}
        className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] shadow-sm cursor-pointer"
      >
        <span className="font-bold leading-[1.2] text-[#826897] text-[15px] whitespace-nowrap">
          See the full certificate
        </span>
        <img
          src={assets.arrows.mauve}
          alt=""
          width={18}
          height={18}
          className="block shrink-0"
        />
      </button>
    </section>
  );
}
