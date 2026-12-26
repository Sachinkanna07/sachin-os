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

export function GiggleGalleryDemoLab({
  id = "giggle-gallery-lab",
}: { id?: string } = {}) {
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
    setBidLog([
      "Auction scheduled: single-edition artwork reserved under row lock.",
    ]);
    setCheckoutSteps([]);
    setSellerSteps([
      "Seller approved by admin -> ready to request scoped Vercel Blob upload intent.",
    ]);
  };

  return (
    <div
      id={id || undefined}
      className="swiss-plate-dark scroll-mt-24 rounded p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#273142] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="rounded bg-[#0047FF] px-2 py-0.5 font-semibold uppercase tracking-wider text-[#FFFFFF]">
              04 · Exhibition Plate · No Real Transactions
            </span>
            <Link
              href="/projects/giggle-gallery"
              className="inline-flex items-center gap-1 text-[#7AA2FF] hover:underline"
            >
              <span>Read Giggle Gallery Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F3F5F8] sm:text-3xl">
            Giggle Gallery{" "}
            <span className="font-serif font-normal italic swiss-italic-buffer">
              Marketplace Workflow
            </span>{" "}
            Demo
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#B3BDCC]">
            Simulate buyer checkout idempotency, single-edition auction locks,
            and seller upload-intent moderation. Clearly separate from live
            Razorpay test-mode processing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="inline-flex rounded border border-[#273142] bg-[#161D28] p-0.5">
            <button
              type="button"
              aria-pressed={roleView === "buyer"}
              onClick={() => setRoleView("buyer")}
              className={`min-h-[34px] rounded px-3 py-1 font-mono text-xs transition-colors ${
                roleView === "buyer"
                  ? "bg-[#0047FF] font-semibold text-[#FFFFFF]"
                  : "text-[#B3BDCC] hover:text-[#F3F5F8]"
              }`}
            >
              Buyer &amp; Auction Flow
            </button>
            <button
              type="button"
              aria-pressed={roleView === "seller"}
              onClick={() => setRoleView("seller")}
              className={`min-h-[34px] rounded px-3 py-1 font-mono text-xs transition-colors ${
                roleView === "seller"
                  ? "bg-[#0047FF] font-semibold text-[#FFFFFF]"
                  : "text-[#B3BDCC] hover:text-[#F3F5F8]"
              }`}
            >
              Seller &amp; Admin Flow
            </button>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#273142] bg-[#161D28] px-3 py-1.5 font-mono text-xs text-[#B3BDCC] transition-colors hover:border-[#7AA2FF] hover:text-[#F3F5F8]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {roleView === "buyer" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {SAMPLE_ARTWORKS.map((art) => {
                const selected = art.id === activeArt.id;
                const stock = stockMap[art.id] ?? 0;
                return (
                  <button
                    key={art.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSelectedArtId(art.id);
                      setCheckoutSteps([]);
                    }}
                    className={`rounded border p-2.5 text-left transition-colors ${
                      selected
                        ? "border-[#7AA2FF] bg-[#161D28]"
                        : "border-[#273142] bg-[#0F141C] hover:border-[#7AA2FF]/60"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#273142] bg-[#0F141C]">
                      <Image
                        src={art.image}
                        alt={art.title}
                        fill
                        sizes="(max-width: 640px) 44vw, (max-width: 1024px) 46vw, 210px"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-2 font-display text-base font-bold leading-tight text-[#F3F5F8]">
                      {art.title}
                    </div>
                    <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#B3BDCC]">
                      <span>₹{art.priceInr}</span>
                      <span
                        className={
                          stock > 0 ? "text-[#7AA2FF]" : "text-[#FF7A59]"
                        }
                      >
                        Stock: {stock}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="rounded border border-[#273142] bg-[#161D28] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="flex items-center gap-1.5 text-[#7AA2FF]">
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Idempotent Checkout Simulation ({activeArt.title})</span>
                </span>
                <span className="text-[#B3BDCC]">
                  Remaining Stock:{" "}
                  <strong className="text-[#F3F5F8]">{currentStock}</strong>
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => simulateCheckout(false)}
                  className="min-h-[38px] rounded border border-[#0047FF] bg-[#0047FF] px-3.5 py-2 font-mono text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#7AA2FF]"
                >
                  Simulate Checkout
                </button>
                <button
                  type="button"
                  onClick={() => simulateCheckout(true)}
                  className="min-h-[38px] rounded border border-[#273142] bg-[#0F141C] px-3.5 py-2 font-mono text-xs font-medium text-[#F3F5F8] transition-colors hover:border-[#7AA2FF]"
                >
                  Simulate Checkout + Duplicate Webhook
                </button>
              </div>

              {checkoutSteps.length > 0 && (
                <ul className="mt-3 space-y-1.5 rounded border border-[#273142] bg-[#0F141C] p-3 font-mono text-[11px] text-[#F3F5F8]">
                  {checkoutSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded border border-[#273142] bg-[#161D28] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-mono text-xs text-[#FF7A59]">
                  <Gavel className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Single-Edition Auction · Current Bid: ₹{highestBid}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={placeSimulatedBid}
                  className="min-h-[36px] rounded border border-[#C8320F] bg-[#C8320F] px-3 py-1 font-mono text-xs font-semibold text-[#FFFFFF] transition-colors hover:border-[#FF7A59]"
                >
                  Place +₹500 Bid
                </button>
              </div>
              <ul className="mt-2.5 space-y-1 font-mono text-[11px] text-[#B3BDCC]">
                {bidLog.map((entry, idx) => (
                  <li key={idx}>• {entry}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded border border-[#273142] bg-[#161D28] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#273142] pb-3">
            <span className="flex items-center gap-2 font-mono text-xs text-[#7AA2FF]">
              <UploadCloud className="h-4 w-4" aria-hidden="true" />
              <span>Seller Upload-Intent &amp; Admin Moderation Pipeline</span>
            </span>
            <button
              type="button"
              onClick={runSellerStep}
              className="min-h-[36px] rounded border border-[#0047FF] bg-[#0047FF] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#FFFFFF]"
            >
              Simulate Upload &amp; Moderation Flow
            </button>
          </div>
          <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#F3F5F8]">
            {sellerSteps.map((s) => (
              <li key={s} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7AA2FF]"
                  aria-hidden="true"
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
