import { assets } from "../assets";
import { CATEGORIES, PRODUCTS, type ProductItem } from "../data/siteData";

type ProductsProps = {
  selectedCategory: string | null;
  onClearCategory: () => void;
  onAddToCart: (product: ProductItem) => void;
  onBuildBundle: () => void;
};

export function Products({
  selectedCategory,
  onClearCategory,
  onAddToCart,
  onBuildBundle,
}: ProductsProps) {
  const visibleProducts = selectedCategory
    ? PRODUCTS.filter((p) => p.category === selectedCategory)
    : PRODUCTS;

  const activeCategoryName = selectedCategory
    ? CATEGORIES.find((c) => c.id === selectedCategory)?.title
    : null;

  return (
    <section
      id="products"
      className="bg-white flex flex-col items-center px-4 sm:px-8 lg:px-12 xl:px-[120px] py-14 sm:py-20 lg:py-[112px] w-full"
    >
      <div className="flex flex-col gap-8 sm:gap-[40px] items-center w-full max-w-[1200px]">
        <div className="flex flex-col gap-[12px] items-center text-center">
          <h2 className="font-extrabold leading-[1.04] text-[32px] sm:text-[40px] lg:text-[56px] text-[#061a3f] tracking-[-0.8px] sm:tracking-[-1.12px]">
            Most researched this month
          </h2>
          <p className="font-normal leading-[1.6] text-[16px] sm:text-[18px] text-[#51607a]">
            Prices in CAD. Bundle 3+ vials and save up to 20%.
          </p>
          {activeCategoryName && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="text-[13px] font-semibold bg-[#f2f1ff] text-[#403c6e] px-3 py-1.5 rounded-full">
                Filtered by: {activeCategoryName}
              </span>
              <button
                type="button"
                onClick={onClearCategory}
                className="text-[13px] font-bold text-[#826897] hover:text-[#403c6e] underline cursor-pointer"
              >
                Show all
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-[20px] items-stretch lg:items-start w-full">
          {/* Featured Bundle Card */}
          <div className="feature-card-bg min-h-[500px] sm:min-h-[560px] lg:h-[760px] overflow-hidden relative rounded-[28px] sm:rounded-[32px] shrink-0 w-full lg:w-[340px] xl:w-[384px] p-6 sm:p-8 flex flex-col justify-between">
            <div className="relative z-10 flex flex-col gap-3">
              <p className="font-bold leading-[1.2] text-[12px] text-[rgba(255,255,255,0.85)] tracking-[1.44px] uppercase">
                BUNDLE &amp; SAVE
              </p>
              <h3 className="font-extrabold leading-[1.08] text-[30px] sm:text-[36px] lg:text-[40px] text-white tracking-[-0.6px] max-w-[320px]">
                Mix any 10 vials, save 20%.
              </h3>
              <p className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.85)] max-w-[300px]">
                Discount applies automatically at checkout.
              </p>
            </div>

            <div className="relative flex justify-center lg:block my-2 lg:my-0 lg:flex-1">
              <div className="size-[260px] sm:size-[320px] lg:size-[380px] xl:size-[440px] lg:absolute lg:left-[-28px] lg:top-[10px]">
                <img
                  src={assets.vials.reta50}
                  alt="Mix any 10 vials bundle"
                  className="size-full object-cover pointer-events-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onBuildBundle}
              className="relative z-10 self-start bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center px-[24px] sm:px-[26px] py-[14px] sm:py-[16px] rounded-[999px] cursor-pointer"
            >
              <span className="font-bold leading-[1.2] text-[#0a5cb8] text-[15px] whitespace-nowrap">
                Build a bundle
              </span>
              <img
                src={assets.arrows.blue}
                alt=""
                width={18}
                height={18}
                className="block shrink-0"
              />
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-[20px] w-full flex-1 min-w-0">
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className={`bg-white flex flex-col gap-[12px] items-start pb-[18px] pt-[8px] px-[8px] rounded-[28px] w-full ${
                  product.shadowStrong
                    ? "drop-shadow-[0px_24px_24px_#f6ecff]"
                    : "drop-shadow-[0px_24px_24px_rgba(246,236,255,0.22)]"
                }`}
              >
                <div className="product-tile-bg h-[220px] overflow-hidden relative rounded-[22px] w-full">
                  <div className="absolute left-1/2 -translate-x-1/2 size-[230px] top-[-4px]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-full object-cover pointer-events-none"
                    />
                  </div>
                  <div className="price-chip-gradient absolute flex items-start left-[12px] px-[12px] py-[6px] rounded-[999px] top-[12px]">
                    <span className="font-bold leading-[1.2] text-[15px] text-white whitespace-nowrap">
                      {product.priceFormatted}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between px-[8px] w-full gap-2">
                  <div className="flex flex-col gap-[2px] items-start min-w-0 flex-1">
                    <p className="font-bold leading-[1.25] text-[17px] text-[#061a3f] tracking-[-0.085px] w-full">
                      {product.name}
                    </p>
                    <p className="font-normal leading-[1.5] text-[13px] text-[#51607a] w-full">
                      {product.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    aria-label={`Add ${product.name} to bag`}
                    className="bg-[#23284e] hover:bg-[#403c6e] transition-colors flex items-center justify-center rounded-[999px] shrink-0 size-[42px] cursor-pointer"
                  >
                    <img
                      src={assets.arrows.cardLight}
                      alt=""
                      width={18}
                      height={18}
                      className="block"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
