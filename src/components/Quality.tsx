import {
  QUALITY_PRIMARY_STEPS,
  QUALITY_SECONDARY_STEPS,
} from "../data/siteData";

type QualityProps = {
  onOpenCoaModal: () => void;
};

export function Quality({ onOpenCoaModal }: QualityProps) {
  return (
    <section
      id="quality"
      className="bg-gradient-to-b from-[#403c6e] to-[#7b74d4] flex flex-col items-center px-4 sm:px-8 lg:px-12 xl:px-[120px] py-14 sm:py-20 lg:py-[112px] w-full"
    >
      <div className="flex flex-col gap-8 sm:gap-[48px] w-full max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 w-full">
          <h2 className="font-extrabold leading-[1.04] text-[32px] sm:text-[40px] lg:text-[56px] text-white tracking-[-0.8px] sm:tracking-[-1.12px] max-w-[640px]">
            Tested before it is listed. Every time.
          </h2>
          <button
            type="button"
            onClick={onOpenCoaModal}
            className="bg-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.2)] transition-colors border-[1.5px] border-[rgba(255,255,255,0.35)] flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] shrink-0 self-start md:self-auto cursor-pointer"
          >
            <span className="font-bold leading-[1.2] text-[15px] text-white whitespace-nowrap">
              Read our standard
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-[20px] w-full">
          {QUALITY_PRIMARY_STEPS.map((step) => (
            <div
              key={step.number}
              className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.25)] flex flex-col gap-4 sm:gap-[20px] items-start p-6 sm:p-[32px] rounded-[28px] sm:rounded-[32px]"
            >
              <div className="flex items-center justify-between w-full">
                <div className="bg-white flex items-center justify-center rounded-[16px] sm:rounded-[18px] size-[50px] sm:size-[56px] shrink-0">
                  <img
                    src={step.icon}
                    alt=""
                    width={26}
                    height={26}
                    className="block"
                  />
                </div>
                <span className="font-extrabold leading-none text-[52px] sm:text-[64px] lg:text-[72px] text-[rgba(255,255,255,0.25)] tracking-[-1.8px]">
                  {step.number}
                </span>
              </div>
              <h3 className="font-extrabold leading-[1.15] text-[22px] sm:text-[26px] lg:text-[28px] text-white tracking-[-0.28px]">
                {step.title}
              </h3>
              <p className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.82)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-[20px] w-full">
          {QUALITY_SECONDARY_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.2)] flex gap-4 sm:gap-[18px] items-start sm:items-center p-5 sm:p-[24px] rounded-[22px] sm:rounded-[24px]"
            >
              <div className="bg-[rgba(255,255,255,0.16)] flex items-center justify-center rounded-[14px] shrink-0 size-[44px] sm:size-[48px]">
                <img
                  src={step.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="block"
                />
              </div>
              <div className="flex flex-col gap-[4px] items-start min-w-0">
                <p className="font-bold leading-[1.25] text-[18px] sm:text-[20px] text-white tracking-[-0.1px]">
                  {step.number}&nbsp;&nbsp;{step.title}
                </p>
                <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.8)]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
