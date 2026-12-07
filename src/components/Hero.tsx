import { assets } from "../assets";

type HeroProps = {
  onOpenCoaModal: () => void;
};

export function Hero({ onOpenCoaModal }: HeroProps) {
  return (
    <section className="hero-gradient flex flex-col gap-[28px] items-center overflow-hidden pt-[64px] lg:pt-[88px] px-6 lg:px-[120px] w-full">
      <button
        type="button"
        onClick={onOpenCoaModal}
        className="bg-[rgba(255,255,255,0.14)] hover:bg-[rgba(255,255,255,0.2)] transition-colors border border-[rgba(255,255,255,0.3)] flex flex-wrap gap-[10px] items-center justify-center pl-[16px] pr-[8px] py-[8px] rounded-[999px] cursor-pointer"
      >
        <span className="font-semibold leading-[1.5] text-[14px] text-white">
          New lot published · Retatrutide LOT-RETA-02
        </span>
        <span className="bg-white flex items-start px-[10px] py-[4px] rounded-[999px]">
          <span className="font-bold leading-[1.2] text-[#826897] text-[12px] tracking-[1.44px] uppercase">
            View
          </span>
        </span>
      </button>

      <h1 className="font-extrabold leading-[0.96] text-[48px] sm:text-[68px] lg:text-[96px] text-white text-center tracking-[-1.6px] lg:tracking-[-2.88px] max-w-[1040px]">
        Purity you can see. Data you can check.
      </h1>

      <p className="font-normal leading-[1.6] text-[16px] sm:text-[18px] text-[rgba(255,255,255,0.85)] text-center max-w-[640px]">
        Research peptides with a lab report behind every lot. HPLC and MS tested
        by an independent lab, shipped across Canada the same day.
      </p>

      <div className="flex flex-wrap gap-[12px] items-center justify-center">
        <a
          href="#products"
          className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[26px] py-[16px] rounded-[999px]"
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
          className="bg-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.2)] transition-colors border-[1.5px] border-[rgba(255,255,255,0.35)] flex gap-[10px] items-center justify-center px-[26px] py-[16px] rounded-[999px]"
        >
          <span className="font-bold leading-[1.2] text-[15px] text-white whitespace-nowrap">
            See lab reports
          </span>
        </a>
      </div>

      {/* Desktop Vial Stage matching exact Figma composition */}
      <div className="hidden lg:block h-[440px] relative shrink-0 w-[1200px]">
        <div className="absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.25)] h-[260px] left-[110px] rounded-[40px] top-[200px] w-[980px]" />

        <div className="absolute left-[250px] size-[330px] top-[50px]">
          <img
            src={assets.vials.cjc}
            alt="CJC-1295 + Ipamorelin vial"
            className="size-full object-cover pointer-events-none select-none"
          />
        </div>

        <div className="absolute left-[620px] size-[330px] top-[50px]">
          <img
            src={assets.vials.ss31}
            alt="SS-31 vial"
            className="size-full object-cover pointer-events-none select-none"
          />
        </div>

        <div className="absolute left-[390px] size-[420px] top-[-20px]">
          <img
            src={assets.vials.reta50}
            alt="Retatrutide 50mg vial"
            className="size-full object-cover pointer-events-none select-none"
          />
        </div>

        <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col gap-[2px] items-start left-[144px] px-[18px] py-[14px] rounded-[18px] top-[232px] whitespace-nowrap">
          <p className="font-extrabold leading-[1.15] text-[28px] text-white tracking-[-0.28px]">
            99%+
          </p>
          <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.85)]">
            purity on every lot
          </p>
        </div>

        <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col gap-[2px] items-start left-[901px] px-[18px] py-[14px] rounded-[18px] top-[174px] whitespace-nowrap">
          <p className="font-extrabold leading-[1.15] text-[28px] text-white tracking-[-0.28px]">
            COA
          </p>
          <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.85)]">
            published per batch
          </p>
        </div>
      </div>

      {/* Responsive Vial Stage for mobile/tablet */}
      <div className="lg:hidden w-full max-w-[680px] pt-4 pb-8">
        <div className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.25)] rounded-[32px] p-6 flex flex-col items-center gap-4">
          <div className="flex items-end justify-center -space-x-10 sm:-space-x-8">
            <img
              src={assets.vials.cjc}
              alt="CJC-1295 vial"
              className="w-[140px] sm:w-[180px] aspect-square object-cover"
            />
            <img
              src={assets.vials.reta50}
              alt="Retatrutide vial"
              className="w-[180px] sm:w-[230px] aspect-square object-cover relative z-10"
            />
            <img
              src={assets.vials.ss31}
              alt="SS-31 vial"
              className="w-[140px] sm:w-[180px] aspect-square object-cover"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-3 w-full">
            <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] px-[18px] py-[12px] rounded-[18px]">
              <p className="font-extrabold leading-[1.15] text-[24px] text-white tracking-[-0.28px]">
                99%+
              </p>
              <p className="text-[13px] text-[rgba(255,255,255,0.85)]">
                purity on every lot
              </p>
            </div>
            <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] px-[18px] py-[12px] rounded-[18px]">
              <p className="font-extrabold leading-[1.15] text-[24px] text-white tracking-[-0.28px]">
                COA
              </p>
              <p className="text-[13px] text-[rgba(255,255,255,0.85)]">
                published per batch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
