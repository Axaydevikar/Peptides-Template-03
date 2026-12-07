import { useState } from "react";
import { assets } from "../assets";
import { NAV_ITEMS } from "../data/siteData";

type HeaderProps = {
  activeNav: string;
  onNavSelect: (id: string) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  cartCount: number;
};

export function Header({
  activeNav,
  onNavSelect,
  onOpenSearch,
  onOpenCart,
  cartCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      id="top"
      className="bg-white flex flex-col items-center px-4 sm:px-8 lg:px-12 py-3 sm:py-[20px] w-full sticky top-0 z-40"
    >
      <div className="backdrop-blur-[12px] bg-[rgba(227,224,224,0.14)] border border-[rgba(209,209,209,0.35)] flex h-[62px] sm:h-[76px] items-center justify-between pl-4 sm:pl-[28px] pr-2.5 sm:pr-[14px] rounded-[999px] w-full max-w-[1344px]">
        <a
          href="#top"
          aria-label="Home"
          className="shrink-0 flex items-center"
        >
          <span className="font-extrabold text-[19px] sm:text-[22px] tracking-[-0.5px] leading-none text-[#23284e] whitespace-nowrap">
            Your Logo
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex gap-[2px] xl:gap-[6px] items-center shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onNavSelect(item.id)}
                className={`flex items-center px-3 xl:px-[16px] py-[10px] rounded-[999px] text-[14px] xl:text-[15px] font-semibold leading-[1.2] whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[rgba(130,104,151,0.65)] text-white"
                    : "text-[#23284e] hover:bg-[rgba(130,104,151,0.12)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex gap-2 sm:gap-[10px] items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search peptides"
            className="bg-[#ac9bba] hover:bg-[#9b88ab] transition-colors flex items-center justify-center rounded-[999px] size-[38px] sm:size-[44px] cursor-pointer"
          >
            <img
              src={assets.icons.searchLight}
              alt=""
              width={20}
              height={20}
              className="block size-[18px] sm:size-[20px]"
            />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open research bag"
            className="relative bg-[#ac9bba] hover:bg-[#9b88ab] transition-colors flex items-center justify-center rounded-[999px] size-[38px] sm:size-[44px] cursor-pointer"
          >
            <img
              src={assets.icons.bagLight}
              alt=""
              width={20}
              height={20}
              className="block size-[18px] sm:size-[20px]"
            />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#403c6e] text-white text-[11px] font-bold leading-none rounded-full min-w-[20px] h-[20px] px-1.5 flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#products"
            onClick={() => onNavSelect("shop")}
            className="hidden sm:flex bg-[#403c6e] hover:bg-[#322f59] transition-colors gap-[10px] items-center justify-center px-5 xl:px-[26px] py-3.5 xl:py-[16px] rounded-[999px] shrink-0"
          >
            <span className="font-bold leading-[1.2] text-[15px] text-white whitespace-nowrap">
              Shop now
            </span>
            <img
              src={assets.arrows.white}
              alt=""
              width={18}
              height={18}
              className="block shrink-0"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden bg-[#403c6e] text-white rounded-full size-[38px] sm:size-[44px] flex items-center justify-center text-[16px] sm:text-[18px] font-bold cursor-pointer"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden mt-3 w-full max-w-[1344px] bg-white border border-[rgba(209,209,209,0.5)] rounded-[24px] p-3 flex flex-col gap-2 shadow-lg"
        >
          <div className="flex flex-wrap gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    onNavSelect(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-[16px] py-[10px] rounded-[999px] text-[14px] font-semibold leading-[1.2] ${
                    isActive
                      ? "bg-[rgba(130,104,151,0.65)] text-white"
                      : "text-[#23284e] bg-[#f4f3fa]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <a
            href="#products"
            onClick={() => {
              onNavSelect("shop");
              setMobileMenuOpen(false);
            }}
            className="sm:hidden bg-[#403c6e] hover:bg-[#322f59] transition-colors flex gap-[10px] items-center justify-center px-5 py-3 rounded-[999px] w-full"
          >
            <span className="font-bold leading-[1.2] text-[14px] text-white whitespace-nowrap">
              Shop now
            </span>
            <img
              src={assets.arrows.white}
              alt=""
              width={16}
              height={16}
              className="block shrink-0"
            />
          </a>
        </nav>
      )}
    </header>
  );
}
