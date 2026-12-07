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
      className="bg-white flex flex-col items-center px-6 lg:px-[120px] py-[80px] lg:py-[112px] w-full"
    >
      <div className="flex flex-col gap-[40px] items-center w-full max-w-[1200px]">
        <div className="flex flex-col gap-[12px] items-center text-center">
          <h2 className="font-extrabold leading-[1.04] text-[40px] lg:text-[56px] text-[#061a3f] tracking-[-1.12px]">
            Most researched this month
          </h2>
          <p className="font-normal leading-[1.6] text-[18px] text-[#51607a]">
            Prices in CAD. Bundle 3+ vials and save up to 20%.
          </p>
          {activeCategoryName && (
            <div className="flex items-center gap-2 pt-2">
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

        <div className="flex flex-col lg:flex-row gap-[20px] items-start w-full">
          {/* Featured Bundle Card */}
          <div className="feature-card-bg h-[620px] lg:h-[760px] overflow-hidden relative rounded-[32px] shrink-0 w-full lg:w-[384px]">
            <p className="absolute font-bold leading-[1.2] left-[32px] text-[12px] text-[rgba(255,255,255,0.85)] top-[36px] tracking-[1.44px] uppercase">
              BUNDLE &amp; SAVE
            </p>
            <h3 className="absolute font-extrabold leading-[1.08] left-[32px] text-[36px] lg:text-[40px] text-white top-[62px] tracking-[-0.6px] max-w-[320px]">
              Mix any 10 vials, save 20%.
            </h3>
            <p className="absolute font-normal leading-[1.6] left-[32px] text-[16px] text-[rgba(255,255,255,0.85)] top-[168px] max-w-[300px]">
              Discount applies automatically at checkout.
            </p>
            <div className="absolute left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-[-28px] size-[380px] lg:size-[440px] top-[210px] lg:top-[240px]">
              <img
                src={assets.vials.reta50}
                alt="Mix any 10 vials bundle"
                className="size-full object-cover pointer-events-none"
              />
            </div>
            <button
              type="button"
              onClick={onBuildBundle}
              className="absolute bg-white hover:bg-[#f7f5fb] transition-colors flex gap-[10px] items-center justify-center left-[32px] px-[26px] py-[16px] rounded-[999px] bottom-[32px] lg:bottom-auto lg:top-[680px] cursor-pointer"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full lg:w-[796px]">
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
