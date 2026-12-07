import { assets } from "../assets";
import { BUNDLE_TIERS } from "../data/siteData";

type BundleProps = {
  onBuildBundle: () => void;
};

export function Bundle({ onBuildBundle }: BundleProps) {
  return (
    <section
      id="bundles"
      className="bg-white flex flex-col items-center px-6 lg:px-[120px] py-[80px] lg:py-[112px] w-full"
    >
      <div className="bundle-banner-bg min-h-[460px] overflow-hidden relative rounded-[40px] w-full max-w-[1200px] p-8 sm:p-12 lg:p-0">
        {/* Desktop exact placement matching Figma */}
        <div className="hidden lg:block h-[460px] relative w-full">
          <p className="absolute font-bold leading-[1.2] left-[64px] text-[12px] text-[rgba(255,255,255,0.85)] top-[72px] tracking-[1.44px] uppercase">
            BUNDLE &amp; SAVE
          </p>
          <p className="absolute font-extrabold leading-[1.15] left-[64px] text-[28px] text-white top-[108px] tracking-[-0.28px]">
            Up to
          </p>
          <p className="absolute font-extrabold leading-[0.96] left-[64px] text-[132px] text-white top-[140px] tracking-[-3.96px]">
            20% off
          </p>
          <p className="absolute font-normal leading-[1.6] left-[64px] text-[18px] text-[rgba(255,255,255,0.9)] top-[290px] max-w-[420px]">
            Mix any 10 research vials. 3+ save 5%, 5+ save 10%.
          </p>

          <button
            type="button"
            onClick={onBuildBundle}
            className="absolute bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center left-[64px] px-[26px] py-[16px] rounded-[999px] top-[360px] cursor-pointer"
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

          <div className="absolute left-[620px] size-[300px] top-[90px]">
            <img
              src={assets.vials.cjc}
              alt="CJC-1295 vial"
              className="size-full object-cover pointer-events-none"
            />
          </div>
          <div className="absolute left-[730px] size-[340px] top-[60px]">
            <img
              src={assets.vials.glp1}
              alt="GLP-1 vial"
              className="size-full object-cover pointer-events-none"
            />
          </div>
          <div className="absolute left-[860px] size-[300px] top-[90px]">
            <img
              src={assets.vials.ss31}
              alt="SS-31 vial"
              className="size-full object-cover pointer-events-none"
            />
          </div>
          <div className="absolute left-[960px] size-[260px] top-[120px]">
            <img
              src={assets.vials.ta1}
              alt="Thymosin Alpha-1 vial"
              className="size-full object-cover pointer-events-none"
            />
          </div>

          <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col items-start left-[640px] px-[16px] py-[10px] rounded-[16px] top-[360px]">
            <p className="font-extrabold leading-[1.15] text-[28px] text-white tracking-[-0.28px]">
              {BUNDLE_TIERS[0].discount}
            </p>
            <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.85)]">
              {BUNDLE_TIERS[0].requirement}
            </p>
          </div>
          <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col items-start left-[810px] px-[16px] py-[10px] rounded-[16px] top-[360px]">
            <p className="font-extrabold leading-[1.15] text-[28px] text-white tracking-[-0.28px]">
              {BUNDLE_TIERS[1].discount}
            </p>
            <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.85)]">
              {BUNDLE_TIERS[1].requirement}
            </p>
          </div>
          <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col items-start left-[980px] px-[16px] py-[10px] rounded-[16px] top-[360px]">
            <p className="font-extrabold leading-[1.15] text-[28px] text-white tracking-[-0.28px]">
              {BUNDLE_TIERS[2].discount}
            </p>
            <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.85)]">
              {BUNDLE_TIERS[2].requirement}
            </p>
          </div>
        </div>

        {/* Mobile / tablet layout */}
        <div className="lg:hidden flex flex-col gap-6 items-start">
          <p className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.85)] tracking-[1.44px] uppercase">
            BUNDLE &amp; SAVE
          </p>
          <div>
            <p className="font-extrabold leading-[1.15] text-[24px] text-white tracking-[-0.28px]">
              Up to
            </p>
            <p className="font-extrabold leading-[0.96] text-[72px] sm:text-[96px] text-white tracking-[-2.5px]">
              20% off
            </p>
          </div>
          <p className="font-normal leading-[1.6] text-[16px] sm:text-[18px] text-[rgba(255,255,255,0.9)] max-w-[420px]">
            Mix any 10 research vials. 3+ save 5%, 5+ save 10%.
          </p>
          <div className="flex flex-wrap gap-3">
            {BUNDLE_TIERS.map((tier) => (
              <div
                key={tier.requirement}
                className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.3)] flex flex-col items-start px-[16px] py-[10px] rounded-[16px]"
              >
                <p className="font-extrabold leading-[1.15] text-[24px] text-white tracking-[-0.28px]">
                  {tier.discount}
                </p>
                <p className="font-normal leading-[1.5] text-[13px] text-[rgba(255,255,255,0.85)]">
                  {tier.requirement}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={onBuildBundle}
            className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[26px] py-[16px] rounded-[999px] cursor-pointer"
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
      </div>
    </section>
  );
}
