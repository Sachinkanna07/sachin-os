"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Gavel,
  RotateCcw,
  ShoppingBag,
  UploadCloud,
} from "lucide-react";

const SAMPLE_ARTWORKS = [
  {
    id: "art-1",
    title: "Midnight Tide",
    artist: "Demo Studio Artist",
    mood: "Contemplative",
    priceInr: 4500,
    initialStock: 1,
    image: "/images/projects/giggle-gallery/midnight-tide.png",
  },
  {
    id: "art-2",
    title: "Blue Thread",
    artist: "Demo Studio Artist",
    mood: "Kinetic",
    priceInr: 3200,
    initialStock: 2,
    image: "/images/projects/giggle-gallery/blue-thread.png",
  },
];

export function GiggleGalleryDemoLab({ id = "giggle-gallery-lab" }: { id?: string } = {}) {
  const [roleView, setRoleView] = useState<"buyer" | "seller">("buyer");
  const [selectedArtId, setSelectedArtId] = useState("art-1");
  const [stockMap, setStockMap] = useState<Record<string, number>>({
    "art-1": 1,
    "art-2": 2,
  });
  const [highestBid, setHighestBid] = useState(5000);
  const [bidLog, setBidLog] = useState<string[]>([
    "Auction scheduled: single-edition artwork reserved under row lock.",
  ]);
  const [checkoutSteps, setCheckoutSteps] = useState<string[]>([]);
  const [sellerSteps, setSellerSteps] = useState<string[]>([
    "Seller approved by admin -> ready to request scoped Vercel Blob upload intent.",
  ]);

  const activeArt =
    SAMPLE_ARTWORKS.find((a) => a.id === selectedArtId) ?? SAMPLE_ARTWORKS[0];
  const currentStock = stockMap[activeArt.id] ?? 0;

  const simulateCheckout = (duplicateWebhook: boolean) => {
    if (currentStock <= 0) {
      setCheckoutSteps([
        "1. Server reloaded stock = 0 in PostgreSQL.",
        "2. Conditional stock decrement failed safely.",
        "3. Conflict handler recorded simulated refund state (no oversell).",
      ]);
      return;
    }

    setStockMap((prev) => ({
      ...prev,
      [activeArt.id]: Math.max(0, (prev[activeArt.id] ?? 0) - 1),
    }));

    const steps = [
      `1. Server computed authoritative total: ₹${activeArt.priceInr} (${activeArt.priceInr * 100} paise).`,
      "2. Created Razorpay test-mode order simulation & verified HMAC signature.",
      "3. Locked payment row in PostgreSQL and decremented stock conditionally.",
    ];
    if (duplicateWebhook) {
      steps.push(
        "4. Duplicate webhook arrived -> payment already CONFIRMED; returned idempotently without decrementing stock twice."
      );
    }
    setCheckoutSteps(steps);
  };

  const placeSimulatedBid = () => {
    const nextBid = highestBid + 500;
    setHighestBid(nextBid);
    setBidLog((prev) => [
      `Row-locked bid accepted: ₹${nextBid} (append-only record; bidder identity hidden publicly).`,
      ...prev.slice(0, 3),
    ]);
  };

  const runSellerStep = () => {
    setSellerSteps([
      "1. Issued UUID upload intent: prefix `/sellers/demo-artist/art-draft.png` (12 MB PNG/JPG/WebP).",
      "2. Verified Blob completion callback hostname & exact pathname.",
      "3. Created artwork record as `PENDING_REVIEW` (excluded from public catalog until admin approves).",
      "4. Mixed-seller fulfillment guard: transitions allowed only when all order lines belong to this seller.",
    ]);
  };

  const resetAll = () => {
    setStockMap({ "art-1": 1, "art-2": 2 });
    setHighestBid(5000);
    setBidLog(["Auction scheduled: single-edition artwork reserved under row lock."]);
    setCheckoutSteps([]);
    setSellerSteps([
      "Seller approved by admin -> ready to request scoped Vercel Blob upload intent.",
    ]);
  };

  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-sm border border-[#141413] bg-[#141413] p-5 text-[#FAF8F4] sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2E2D2A] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="rounded-sm bg-[#C8F135] px-2 py-0.5 font-semibold uppercase tracking-wider text-[#141413]">
              04 · Exhibition Plate · No Real Transactions
            </span>
            <Link
              href="/projects/giggle-gallery"
              className="inline-flex items-center gap-1 text-[#E84A27] hover:underline"
            >
              <span>Read Giggle Gallery Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <h2 className="mt-2 font-sans text-2xl font-bold text-[#FAF8F4] sm:text-3xl">
            Giggle Gallery{" "}
            <span className="font-serif font-normal italic">
              Marketplace Workflow
            </span>{" "}
            Demo
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#C9C6BE]">
            Simulate buyer checkout idempotency, single-edition auction locks,
            and seller upload-intent moderation. Clearly separate from live
            Razorpay test-mode processing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="inline-flex rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] p-0.5">
            <button
              type="button"
              onClick={() => setRoleView("buyer")}
              className={`rounded-sm px-3 py-1 font-mono text-xs transition-colors ${
                roleView === "buyer"
                  ? "bg-[#C8F135] font-semibold text-[#141413]"
                  : "text-[#B5B2AA] hover:text-[#FAF8F4]"
              }`}
            >
              Buyer &amp; Auction Flow
            </button>
            <button
              type="button"
              onClick={() => setRoleView("seller")}
              className={`rounded-sm px-3 py-1 font-mono text-xs transition-colors ${
                roleView === "seller"
                  ? "bg-[#C8F135] font-semibold text-[#141413]"
                  : "text-[#B5B2AA] hover:text-[#FAF8F4]"
              }`}
            >
              Seller &amp; Admin Flow
            </button>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] px-3 py-1.5 font-mono text-xs text-[#C9C6BE] transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {roleView === "buyer" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Artwork selector + real seeded art preview */}
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {SAMPLE_ARTWORKS.map((art) => {
                const selected = art.id === activeArt.id;
                const stock = stockMap[art.id] ?? 0;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setSelectedArtId(art.id);
                      setCheckoutSteps([]);
                    }}
                    className={`rounded-sm border p-2.5 text-left transition-colors ${
                      selected
                        ? "border-[#C8F135] bg-[#1E1D1B]"
                        : "border-[#2E2D2A] bg-[#191816] hover:border-[#5E5C57]"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#2E2D2A] bg-[#0F0F0E]">
                      <Image
                        src={art.image}
                        alt={art.title}
                        fill
                        sizes="(max-width: 640px) 44vw, (max-width: 1024px) 46vw, 210px"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-2 font-serif text-lg leading-tight text-[#FAF8F4]">
                      {art.title}
                    </div>
                    <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#B5B2AA]">
                      <span>₹{art.priceInr}</span>
                      <span className={stock > 0 ? "text-[#C8F135]" : "text-[#E84A27]"}>
                        Stock: {stock}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Checkout + Auction simulation */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="flex items-center gap-1.5 text-[#C8F135]">
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Idempotent Checkout Simulation ({activeArt.title})</span>
                </span>
                <span className="text-[#B5B2AA]">
                  Remaining Stock: <strong className="text-[#FAF8F4]">{currentStock}</strong>
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => simulateCheckout(false)}
                  className="rounded-sm border border-[#C8F135] bg-[#C8F135] px-3.5 py-2 font-mono text-xs font-semibold text-[#141413] transition-colors hover:bg-[#b8e222]"
                >
                  Simulate Checkout
                </button>
                <button
                  type="button"
                  onClick={() => simulateCheckout(true)}
                  className="rounded-sm border border-[#4A4843] bg-[#141413] px-3.5 py-2 font-mono text-xs font-medium text-[#FAF8F4] transition-colors hover:border-[#C8F135]"
                >
                  Simulate Checkout + Duplicate Webhook
                </button>
              </div>

              {checkoutSteps.length > 0 && (
                <ul className="mt-3 space-y-1.5 rounded-sm border border-[#2E2D2A] bg-[#141413] p-3 font-mono text-[11px] text-[#E6E3DC]">
                  {checkoutSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-mono text-xs text-[#FF8566]">
                  <Gavel className="h-3.5 w-3.5" />
                  <span>Single-Edition Auction · Current Bid: ₹{highestBid}</span>
                </span>
                <button
                  type="button"
                  onClick={placeSimulatedBid}
                  className="rounded-sm border border-[#B83214] bg-[#B83214] px-3 py-1 font-mono text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#A82E12]"
                >
                  Place +₹500 Bid
                </button>
              </div>
              <ul className="mt-2.5 space-y-1 font-mono text-[11px] text-[#C9C6BE]">
                {bidLog.map((entry, idx) => (
                  <li key={idx}>• {entry}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-sm border border-[#2E2D2A] bg-[#1E1D1B] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E2D2A] pb-3">
            <span className="flex items-center gap-2 font-mono text-xs text-[#C8F135]">
              <UploadCloud className="h-4 w-4" />
              <span>Seller Upload-Intent &amp; Admin Moderation Pipeline</span>
            </span>
            <button
              type="button"
              onClick={runSellerStep}
              className="rounded-sm border border-[#C8F135] bg-[#C8F135] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#141413]"
            >
              Simulate Upload &amp; Moderation Flow
            </button>
          </div>
          <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#E6E3DC]">
            {sellerSteps.map((s) => (
              <li key={s} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8F135]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
