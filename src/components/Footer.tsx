import { useState, type FormEvent } from "react";
import { assets } from "../assets";
import { FOOTER_COLUMNS, PAYMENT_METHODS } from "../data/siteData";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="bg-[#403c6e] flex flex-col items-center pb-[40px] w-full"
    >
      {/* Newsletter CTA Band */}
      <div className="bg-white flex flex-col items-center px-4 sm:px-8 lg:px-12 xl:px-[120px] py-12 sm:py-16 lg:py-[80px] w-full">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 w-full max-w-[1200px]">
          <div className="flex flex-col gap-3 sm:gap-[14px] items-start text-[#23284e] max-w-[620px]">
            <p className="font-bold leading-[1.2] text-[12px] tracking-[1.44px] uppercase">
              NEWSLETTER
            </p>
            <h2 className="font-extrabold leading-none text-[34px] sm:text-[48px] lg:text-[56px] xl:text-[72px] tracking-[-1px] sm:tracking-[-1.8px]">
              Be first to the next lot.
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 w-full lg:w-[440px] xl:w-[480px] shrink-0">
            <form
              onSubmit={handleSubmit}
              className="bg-[#eceeff] border border-[#cacddf] flex flex-col sm:flex-row gap-2 sm:gap-[12px] items-stretch sm:items-center p-2 sm:pl-[20px] sm:pr-[6px] sm:py-[6px] rounded-[24px] sm:rounded-[999px] w-full"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0 px-3 sm:px-0 py-2 sm:py-0">
                <img
                  src={assets.icons.mail}
                  alt=""
                  width={18}
                  height={18}
                  className="block shrink-0"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="flex-1 min-w-0 bg-transparent font-normal leading-[1.6] text-[#23284e] placeholder:text-[#23284e]/75 text-[15px] sm:text-[16px] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-3 sm:py-[16px] rounded-[999px] shrink-0 cursor-pointer"
              >
                <span className="font-bold leading-[1.2] text-[#23284e] text-[15px] whitespace-nowrap">
                  Subscribe
                </span>
              </button>
            </form>
            {subscribedEmail && (
              <p className="text-[13px] font-semibold text-[#403c6e] pl-4">
                Subscribed {subscribedEmail} for new lot releases.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12 pb-10 sm:pb-[48px] pt-12 sm:pt-[72px] px-4 sm:px-8 lg:px-12 xl:px-[120px] w-full max-w-[1440px]">
        <div className="flex flex-col gap-[20px] items-start max-w-[320px]">
          <span className="font-extrabold text-[28px] sm:text-[32px] tracking-[-0.8px] leading-none text-white whitespace-nowrap">
            Your Logo
          </span>
          <a
            href="mailto:support@yourbrand.com"
            className="font-semibold leading-[1.6] text-[15px] sm:text-[16px] text-white hover:underline"
          >
            support@yourbrand.com
          </a>
          <div className="flex flex-wrap gap-[8px] items-start">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] flex items-start px-[12px] py-[6px] rounded-[6px] font-bold leading-[1.2] text-[10px] text-white tracking-[1.2px] uppercase whitespace-nowrap"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 xl:gap-[64px] items-start w-full lg:w-auto">
          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.heading}
              className="flex flex-col gap-3 sm:gap-[14px] items-start lg:w-[140px] xl:w-[160px]"
            >
              <p className="font-bold leading-[1.2] text-[12px] text-white tracking-[1.44px] uppercase">
                {col.heading}
              </p>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.8)] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="flex flex-col items-start px-4 sm:px-8 lg:px-12 xl:px-[120px] w-full max-w-[1440px]">
        <div className="border-t border-[rgba(255,255,255,0.2)] flex flex-col sm:flex-row font-normal items-start sm:items-center justify-between gap-3 leading-[1.5] pt-[24px] text-[14px] text-[rgba(255,255,255,0.7)] w-full">
          <p>
            © 2026 Your Brand. For laboratory research use only. Not for human or
            veterinary use.
          </p>
          <a
            href="mailto:support@yourbrand.com"
            className="hover:text-white transition-colors shrink-0"
          >
            support@yourbrand.com
          </a>
        </div>
      </div>
    </footer>
  );
}
