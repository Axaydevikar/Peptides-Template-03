import { useState, type FormEvent } from "react";
import { COA_METRICS, PRODUCTS, type ProductItem } from "../data/siteData";

export type CartItem = {
  product: ProductItem;
  quantity: number;
};

type SearchModalProps = {
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
};

export function SearchModal({ open, onClose, onAddToCart }: SearchModalProps) {
  const [query, setQuery] = useState("");

  if (!open) return null;

  const filtered = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.detail.toLowerCase().includes(query.toLowerCase()) ||
      p.lotCode.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search peptides"
      className="fixed inset-0 z-50 bg-[#23284e]/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-4 pt-10 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[24px] sm:rounded-[28px] w-full max-w-[640px] p-4 sm:p-6 shadow-2xl border border-[#eceeff]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-[#eceeff]">
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search peptides, blends, or lot codes..."
            className="flex-1 min-w-0 text-[15px] sm:text-[16px] text-[#23284e] placeholder:text-[#51607a] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] sm:text-[14px] font-bold text-[#403c6e] px-3 py-1.5 rounded-full bg-[#f2f1ff] shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 max-h-[65vh] sm:max-h-[380px] overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="text-[14px] text-[#51607a] py-6 text-center">
              No compounds matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-3 rounded-[18px] bg-[#f8f7fe] hover:bg-[#f2f1ff] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-[44px] sm:size-[48px] object-cover rounded-[12px] bg-white shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-[15px] text-[#23284e] truncate">
                      {item.name}
                    </p>
                    <p className="text-[12px] sm:text-[13px] text-[#51607a]">
                      {item.detail} · Lot {item.lotCode} ({item.purity})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(item);
                    onClose();
                  }}
                  className="bg-[#403c6e] text-white text-[13px] font-bold px-4 py-2 rounded-full shrink-0 self-end sm:self-auto cursor-pointer"
                >
                  Add {item.priceFormatted}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

type CartDrawerProps = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onAddSuggested: (product: ProductItem) => void;
  onClear: () => void;
};

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onAddSuggested,
  onClear,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const totalVials = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  let discountRate = 0;
  if (totalVials >= 10) discountRate = 0.2;
  else if (totalVials >= 5) discountRate = 0.1;
  else if (totalVials >= 3) discountRate = 0.05;

  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Research bag and bundle builder"
      className="fixed inset-0 z-50 bg-[#23284e]/60 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[440px] h-full flex flex-col justify-between p-4 sm:p-6 shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#eceeff]">
            <div>
              <h3 className="font-extrabold text-[22px] text-[#23284e]">
                Research Bag
              </h3>
              <p className="text-[13px] text-[#51607a]">
                {totalVials} {totalVials === 1 ? "vial" : "vials"} ·{" "}
                {discountRate > 0
                  ? `${Math.round(discountRate * 100)}% bundle discount active`
                  : "Add 3+ vials for 5–20% off"}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-[13px] font-bold text-[#403c6e] px-3 py-1.5 rounded-full bg-[#f2f1ff] cursor-pointer"
            >
              Close
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[15px] text-[#51607a] mb-5">
                Your bag is empty. Pick compounds below to start a bundle.
              </p>
              <div className="flex flex-col gap-2 text-left">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 rounded-[16px] bg-[#f8f7fe]"
                  >
                    <div>
                      <p className="font-bold text-[14px] text-[#23284e]">
                        {p.name}
                      </p>
                      <p className="text-[12px] text-[#51607a]">
                        {p.priceFormatted} · {p.detail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddSuggested(p)}
                      className="bg-[#403c6e] text-white text-[12px] font-bold px-3 py-1.5 rounded-full cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-[18px] bg-[#f8f7fe]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-[52px] object-cover rounded-[12px] bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-[14px] text-[#23284e] truncate">
                        {product.name}
                      </p>
                      <p className="text-[12px] text-[#51607a]">
                        {product.priceFormatted} CAD
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label={`Decrease ${product.name} quantity`}
                      className="size-[28px] rounded-full bg-white border border-[#cacddf] font-bold text-[#23284e] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-bold text-[14px] w-5 text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label={`Increase ${product.name} quantity`}
                      className="size-[28px] rounded-full bg-white border border-[#cacddf] font-bold text-[#23284e] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-4 border-t border-[#eceeff] flex flex-col gap-3 mt-6">
            <div className="flex justify-between text-[14px] text-[#51607a]">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)} CAD</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[14px] font-semibold text-[#826897]">
                <span>Bundle discount ({Math.round(discountRate * 100)}%)</span>
                <span>−${discountAmount.toFixed(2)} CAD</span>
              </div>
            )}
            <div className="flex justify-between text-[18px] font-extrabold text-[#23284e]">
              <span>Estimated Total</span>
              <span>${total.toFixed(2)} CAD</span>
            </div>

            {checkedOut ? (
              <div className="bg-[#f2f1ff] text-[#403c6e] text-[13px] font-semibold p-3 rounded-[14px] text-center">
                Order request prepared for Xpresspost dispatch. Thank you!
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(true);
                  setTimeout(() => {
                    setCheckedOut(false);
                    onClear();
                    onClose();
                  }, 1800);
                }}
                className="bg-[#403c6e] hover:bg-[#322f59] transition-colors text-white font-bold py-3.5 rounded-full text-[15px] cursor-pointer"
              >
                Continue to Checkout
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

type CoaModalProps = {
  open: boolean;
  onClose: () => void;
};

export function CoaModal({ open, onClose }: CoaModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Certificate of Analysis LOT-RETA-02"
      className="fixed inset-0 z-50 bg-[#23284e]/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[24px] sm:rounded-[32px] w-full max-w-[640px] max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl border border-[#eceeff]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 sm:pb-5 border-b border-[#eceeff]">
          <div className="min-w-0">
            <p className="font-bold text-[11px] sm:text-[12px] text-[#826897] tracking-[1.44px] uppercase">
              CERTIFICATE OF ANALYSIS · LOT LOT-RETA-02
            </p>
            <h3 className="font-extrabold text-[22px] sm:text-[28px] text-[#23284e] mt-1 leading-[1.15]">
              Retatrutide — 99.63% HPLC Purity
            </h3>
            <p className="text-[13px] sm:text-[14px] text-[#51607a] mt-1">
              Tested by independent third-party analytical lab · Sep 26, 2026
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] font-bold text-[#403c6e] px-3 py-1.5 rounded-full bg-[#f2f1ff] shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-5 sm:my-6">
          {COA_METRICS.map((m) => (
            <div key={m.label} className="bg-[#f8f7fe] rounded-[18px] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#51607a]">
                {m.label}
              </p>
              <p className="text-[22px] sm:text-[26px] font-extrabold text-[#403c6e] mt-1">
                {m.value}
              </p>
              <p className="text-[13px] text-[#51607a]">{m.method}</p>
            </div>
          ))}
        </div>

        <p className="text-[13px] text-[#51607a] leading-[1.6]">
          Every vial carries a printed lot identifier traceable to its published
          analytical summary. For laboratory research use only.
        </p>
      </div>
    </div>
  );
}

type SupportModalProps = {
  open: boolean;
  onClose: () => void;
};

export function SupportModal({ open, onClose }: SupportModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      onClose();
    }, 1500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ask support"
      className="fixed inset-0 z-50 bg-[#23284e]/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[24px] sm:rounded-[28px] w-full max-w-[480px] max-h-[90vh] overflow-y-auto p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#eceeff]">
          <h3 className="font-extrabold text-[22px] text-[#23284e]">
            Ask Support
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] font-bold text-[#403c6e] px-3 py-1.5 rounded-full bg-[#f2f1ff] cursor-pointer"
          >
            Close
          </button>
        </div>

        {sent ? (
          <p className="py-8 text-center font-semibold text-[#403c6e]">
            Thank you, {name}. Your message has been sent.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
            <input
              type="text"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              aria-label="Name"
              className="border border-[#cacddf] rounded-[14px] px-4 py-3 text-[15px] text-[#23284e] focus:outline-none focus:border-[#403c6e]"
            />
            <input
              type="tel"
              name="phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              aria-label="Phone number"
              className="border border-[#cacddf] rounded-[14px] px-4 py-3 text-[15px] text-[#23284e] focus:outline-none focus:border-[#403c6e]"
            />
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className="border border-[#cacddf] rounded-[14px] px-4 py-3 text-[15px] text-[#23284e] focus:outline-none focus:border-[#403c6e]"
            />
            <textarea
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              aria-label="Message"
              className="border border-[#cacddf] rounded-[14px] px-4 py-3 text-[15px] text-[#23284e] focus:outline-none focus:border-[#403c6e]"
            />
            <button
              type="submit"
              className="bg-[#403c6e] hover:bg-[#322f59] transition-colors text-white font-bold py-3 rounded-full text-[15px] cursor-pointer"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
