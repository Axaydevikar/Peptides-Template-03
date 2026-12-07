import { assets } from "../assets";
import { CATEGORIES } from "../data/siteData";

type CategoriesProps = {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
};

export function Categories({
  selectedCategory,
  onSelectCategory,
}: CategoriesProps) {
  return (
    <section
      id="categories"
      className="bg-white flex flex-col items-center px-6 lg:px-[120px] py-[80px] lg:py-[112px] w-full"
    >
      <div className="flex flex-col gap-[40px] w-full max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full">
          <h2 className="font-extrabold leading-[1.04] text-[#23284e] text-[40px] lg:text-[56px] tracking-[-1.12px] max-w-[640px]">
            Find your research area.
          </h2>
          <p className="font-normal leading-[1.6] text-[18px] text-[#51607a] max-w-[380px]">
            Four core collections, each lab-tested and lot-tracked.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] w-full">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <a
                key={category.id}
                href="#products"
                onClick={() => onSelectCategory(category.id)}
                className={`group h-[400px] overflow-hidden relative rounded-[32px] w-full block transition-transform hover:-translate-y-1 ${
                  category.bgVariant === "a"
                    ? "category-card-bg-a"
                    : "category-card-bg-b"
                } ${isSelected ? "ring-2 ring-[#403c6e]" : ""}`}
              >
                <div className="absolute left-[-18px] size-[320px] top-[110px]">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="size-full object-cover pointer-events-none transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="absolute backdrop-blur-[7px] bg-[#6d6a90] border border-[rgba(255,255,255,0.28)] flex flex-col gap-[2px] items-start left-[16px] right-[16px] px-[16px] py-[14px] rounded-[18px] top-[16px]">
                  <p className="font-bold leading-[1.25] text-[18px] text-white tracking-[-0.09px]">
                    {category.title}
                  </p>
                  <p className="font-normal leading-[1.5] text-[14px] text-[rgba(255,255,255,0.8)]">
                    {category.count}
                  </p>
                </div>

                <div className="absolute bg-white flex items-center justify-center right-[16px] bottom-[16px] rounded-[999px] size-[48px] shadow-sm transition-transform group-hover:scale-105">
                  <img
                    src={assets.arrows.cardDark}
                    alt=""
                    width={20}
                    height={20}
                    className="block"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
