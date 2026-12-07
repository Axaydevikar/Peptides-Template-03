import { assets } from "../assets";
import { BUNDLE_TIERS } from "../data/siteData";

type BundleProps = {
  onBuildBundle: () => void;
};

export function Bundle({ onBuildBundle }: BundleProps) {
  return (
    <section
      id="bundles"
      className="bg-white flex flex-col items-center px-4 sm:px-8 lg:px-12 xl:px-[120px] py-14 sm:py-20 lg:py-[112px] w-full"
    >
      <div className="bundle-banner-bg overflow-hidden relative rounded-[28px] sm:rounded-[40px] w-full max-w-[1200px] p-6 sm:p-10 lg:p-12 xl:px-[64px] xl:py-[56px]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-6 relative z-10">
          {/* Left Copy & CTA */}
          <div className="flex flex-col items-start gap-4 sm:gap-5 max-w-[440px] shrink-0">
            <p className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.85)] tracking-[1.44px] uppercase">
              BUNDLE &amp; SAVE
            </p>
            <div>
              <p className="font-extrabold leading-[1.15] text-[22px] sm:text-[28px] text-white tracking-[-0.28px]">
                Up to
              </p>
              <p className="font-extrabold leading-[0.96] text-[64px] sm:text-[96px] xl:text-[132px] text-white tracking-[-2px] sm:tracking-[-3.96px]">
                20% off
              </p>
            </div>
            <p className="font-normal leading-[1.6] text-[15px] sm:text-[18px] text-[rgba(255,255,255,0.9)] max-w-[420px]">
              Mix any 10 research vials. 3+ save 5%, 5+ save 10%.
            </p>
            <button
              type="button"
              onClick={onBuildBundle}
              className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] cursor-pointer mt-1"
            >
              <span className="font-bold leading-[1.2] text-[#403c6e] text-[15px] whitespace-nowrap">
                Build a bundle
              </span>
              <img
                src={assets.arrows.bundle}
                alt=""
                width={18}
                height={18}
                className="block shrink-0"
              />
            </button>
          </div>

          {/* Right Vials + Tier Chips */}
          <div className="flex flex-col items-center lg:items-end justify-end gap-4 w-full lg:flex-1 min-w-0">
            <div className="flex items-end justify-center w-full max-w-[540px] pt-2">
              <img
                src={assets.vials.cjc}
                alt="CJC-1295 vial"
                className="w-[28%] max-w-[200px] aspect-square object-cover pointer-events-none -mr-[8%]"
              />
              <img
                src={assets.vials.glp1}
                alt="GLP-1 vial"
                className="w-[32%] max-w-[230px] aspect-square object-cover pointer-events-none relative z-10 -mr-[8%]"
              />
              <img
                src={assets.vials.ss31}
                alt="SS-31 vial"
                className="w-[28%] max-w-[200px] aspect-square object-cover pointer-events-none relative z-20 -mr-[8%]"
              />
              <img
                src={assets.vials.ta1}
                alt="Thymosin Alpha-1 vial"
                className="w-[25%] max-w-[180px] aspect-square object-cover pointer-events-none relative z-30"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-[500px]">
              {BUNDLE_TIERS.map((tier) => (
                <div
                  key={tier.requirement}
                  className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col items-start px-3 sm:px-[16px] py-2.5 sm:py-[10px] rounded-[14px] sm:rounded-[16px]"
                >
                  <p className="font-extrabold leading-[1.15] text-[20px] sm:text-[26px] xl:text-[28px] text-white tracking-[-0.28px]">
                    {tier.discount}
                  </p>
                  <p className="font-normal leading-[1.4] text-[11px] sm:text-[13px] xl:text-[14px] text-[rgba(255,255,255,0.85)] whitespace-nowrap">
                    {tier.requirement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
