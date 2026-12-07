import { assets } from "../assets";
import { FAQS } from "../data/siteData";

type FaqProps = {
  onOpenSupportModal: () => void;
};

export function Faq({ onOpenSupportModal }: FaqProps) {
  return (
    <section
      id="faq"
      className="bg-[#23284e] flex flex-col items-center px-4 sm:px-8 lg:px-12 xl:px-[120px] py-14 sm:py-20 lg:py-[112px] w-full"
    >
      <div className="flex flex-col gap-8 sm:gap-[48px] w-full max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 w-full">
          <div className="flex flex-col gap-3 sm:gap-[16px] items-start">
            <p className="font-bold leading-[1.2] text-[#f4c99e] text-[12px] tracking-[1.44px] uppercase">
              GOOD TO KNOW
            </p>
            <h2 className="font-extrabold leading-[1.04] text-[32px] sm:text-[40px] lg:text-[56px] text-white tracking-[-0.8px] sm:tracking-[-1.12px]">
              Before you order
            </h2>
            <p className="font-normal leading-[1.6] text-[16px] sm:text-[18px] text-white max-w-[520px]">
              Quick answers to the questions we get most.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSupportModal}
            className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] shrink-0 self-start md:self-auto cursor-pointer"
          >
            <span className="font-bold leading-[1.2] text-[#23284e] text-[15px] whitespace-nowrap">
              Ask support
            </span>
            <img
              src={assets.arrows.navy}
              alt=""
              width={18}
              height={18}
              className="block shrink-0"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[24px] w-full">
          {FAQS.map((item) => (
            <div
              key={item.number}
              className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.25)] flex flex-col gap-[14px] items-start p-6 sm:p-[32px] rounded-[24px]"
            >
              <div className="bg-white flex items-center justify-center rounded-[18px] size-[36px] shrink-0">
                <span className="font-bold leading-[1.2] text-[#403c6e] text-[15px]">
                  {item.number}
                </span>
              </div>
              <h3 className="font-bold leading-[1.25] text-[18px] sm:text-[20px] text-white tracking-[-0.1px]">
                {item.question}
              </h3>
              <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.82)]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
