import { assets } from "../assets";

type HeroProps = {
  onOpenCoaModal: () => void;
};

export function Hero({ onOpenCoaModal }: HeroProps) {
  return (
    <section className="hero-gradient flex flex-col gap-5 sm:gap-[28px] items-center overflow-hidden pt-10 sm:pt-[64px] lg:pt-[88px] px-4 sm:px-8 lg:px-12 xl:px-[120px] w-full">
      <button
        type="button"
        onClick={onOpenCoaModal}
        className="bg-[rgba(255,255,255,0.14)] hover:bg-[rgba(255,255,255,0.2)] transition-colors border border-[rgba(255,255,255,0.3)] flex flex-wrap gap-2 sm:gap-[10px] items-center justify-center pl-3.5 sm:pl-[16px] pr-[8px] py-[6px] sm:py-[8px] rounded-[999px] cursor-pointer max-w-full"
      >
        <span className="font-semibold leading-[1.4] text-[12px] sm:text-[14px] text-white text-center">
          New lot published · Retatrutide LOT-RETA-02
        </span>
        <span className="bg-white flex items-start px-[10px] py-[4px] rounded-[999px] shrink-0">
          <span className="font-bold leading-[1.2] text-[#826897] text-[11px] sm:text-[12px] tracking-[1.44px] uppercase">
            View
          </span>
        </span>
      </button>

      <h1 className="font-extrabold leading-[0.98] text-[38px] sm:text-[60px] md:text-[72px] lg:text-[84px] xl:text-[96px] text-white text-center tracking-[-1.2px] sm:tracking-[-2px] lg:tracking-[-2.88px] max-w-[1040px]">
        Purity you can see. Data you can check.
      </h1>

      <p className="font-normal leading-[1.6] text-[15px] sm:text-[18px] text-[rgba(255,255,255,0.85)] text-center max-w-[640px]">
        Research peptides with a lab report behind every lot. HPLC and MS tested
        by an independent lab, shipped across Canada the same day.
      </p>

      <div className="flex flex-wrap gap-3 items-center justify-center w-full sm:w-auto">
        <a
          href="#products"
          className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] w-full sm:w-auto"
        >
          <span className="font-bold leading-[1.2] text-[#403c6e] text-[15px] whitespace-nowrap">
            Shop peptides
          </span>
          <img
            src={assets.arrows.plum}
            alt=""
            width={18}
            height={18}
            className="block shrink-0"
          />
        </a>

        <a
          href="#coa"
          className="bg-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.2)] transition-colors border-[1.5px] border-[rgba(255,255,255,0.35)] flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] w-full sm:w-auto"
        >
          <span className="font-bold leading-[1.2] text-[15px] text-white whitespace-nowrap">
            See lab reports
          </span>
        </a>
      </div>

      {/* Desktop Vial Stage (fluidly centered from lg up to 1200px+) */}
      <div className="hidden lg:block h-[380px] xl:h-[440px] relative w-full max-w-[1200px]">
        <div className="absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.25)] h-[220px] xl:h-[260px] inset-x-[6%] xl:inset-x-[9%] rounded-[36px] xl:rounded-[40px] top-[170px] xl:top-[200px]" />

        <div className="absolute left-1/2 -translate-x-[calc(50%+155px)] xl:-translate-x-[calc(50%+185px)] size-[270px] xl:size-[330px] top-[40px] xl:top-[50px]">
          <img
            src={assets.vials.cjc}
            alt="CJC-1295 + Ipamorelin vial"
            className="size-full object-cover pointer-events-none select-none"
          />
        </div>

        <div className="absolute left-1/2 -translate-x-[calc(50%-155px)] xl:-translate-x-[calc(50%-185px)] size-[270px] xl:size-[330px] top-[40px] xl:top-[50px]">
          <img
            src={assets.vials.ss31}
            alt="SS-31 vial"
            className="size-full object-cover pointer-events-none select-none"
          />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 size-[340px] xl:size-[420px] top-[-10px] xl:top-[-20px]">
          <img
            src={assets.vials.reta50}
            alt="Retatrutide 50mg vial"
            className="size-full object-cover pointer-events-none select-none"
          />
        </div>

        <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col gap-[2px] items-start left-[9%] xl:left-[12%] px-[16px] xl:px-[18px] py-[12px] xl:py-[14px] rounded-[18px] top-[200px] xl:top-[232px] whitespace-nowrap">
          <p className="font-extrabold leading-[1.15] text-[24px] xl:text-[28px] text-white tracking-[-0.28px]">
            99%+
          </p>
          <p className="font-normal leading-[1.5] text-[13px] xl:text-[14px] text-[rgba(255,255,255,0.85)]">
            purity on every lot
          </p>
        </div>

        <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col gap-[2px] items-start right-[9%] xl:right-[11%] px-[16px] xl:px-[18px] py-[12px] xl:py-[14px] rounded-[18px] top-[150px] xl:top-[174px] whitespace-nowrap">
          <p className="font-extrabold leading-[1.15] text-[24px] xl:text-[28px] text-white tracking-[-0.28px]">
            COA
          </p>
          <p className="font-normal leading-[1.5] text-[13px] xl:text-[14px] text-[rgba(255,255,255,0.85)]">
            published per batch
          </p>
        </div>
      </div>

      {/* Responsive Vial Stage for mobile/tablet */}
      <div className="lg:hidden w-full max-w-[680px] pt-2 pb-6 sm:pb-8">
        <div className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.25)] rounded-[28px] sm:rounded-[32px] p-4 sm:p-6 flex flex-col items-center gap-4">
          <div className="flex items-end justify-center w-full max-w-[460px]">
            <img
              src={assets.vials.cjc}
              alt="CJC-1295 vial"
              className="w-[30%] max-w-[170px] aspect-square object-cover -mr-[6%]"
            />
            <img
              src={assets.vials.reta50}
              alt="Retatrutide vial"
              className="w-[40%] max-w-[220px] aspect-square object-cover relative z-10"
            />
            <img
              src={assets.vials.ss31}
              alt="SS-31 vial"
              className="w-[30%] max-w-[170px] aspect-square object-cover -ml-[6%]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 w-full max-w-[420px]">
            <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] px-4 sm:px-[18px] py-3 rounded-[16px] sm:rounded-[18px]">
              <p className="font-extrabold leading-[1.15] text-[20px] sm:text-[24px] text-white tracking-[-0.28px]">
                99%+
              </p>
              <p className="text-[12px] sm:text-[13px] text-[rgba(255,255,255,0.85)]">
                purity on every lot
              </p>
            </div>
            <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] px-4 sm:px-[18px] py-3 rounded-[16px] sm:rounded-[18px]">
              <p className="font-extrabold leading-[1.15] text-[20px] sm:text-[24px] text-white tracking-[-0.28px]">
                COA
              </p>
              <p className="text-[12px] sm:text-[13px] text-[rgba(255,255,255,0.85)]">
                published per batch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
