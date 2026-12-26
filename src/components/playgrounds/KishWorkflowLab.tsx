"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Receipt,
  RotateCcw,
  Sprout,
} from "lucide-react";

type Lang = "en" | "ta";

const COPY = {
  en: {
    badge: "03 · DEMO · Client-Side Simulation",
    title: "KISH Bilingual Agricultural Procurement Lab",
    subtitle:
      "Demonstrates KISH's English / தமிழ் (Tamil) procurement workflow from farmer registration and slot booking through queue progression, weighing/grading, and digital receipt issuance.",
    step1: "1. Farmer & Crop Registration",
    farmerLabel: "Farmer Name",
    villageLabel: "Collection Village",
    cropLabel: "Crop Selection",
    qtyLabel: "Estimated Quantity (Quintals)",
    bookBtn: "Book Procurement Slot",
    step2: "2. Weighbridge Queue & Grading",
    queueAhead: "Vehicles Ahead in Queue",
    advanceBtn: "Advance Queue",
    weightLabel: "Measured Net Weight (kg)",
    moistureLabel: "Moisture (%)",
    gradeLabel: "Assigned Quality Grade",
    issueBtn: "Generate Procurement Receipt",
    step3: "3. Digital Procurement Receipt (DEMO)",
    resetBtn: "Reset Demo",
    note: "Simulated local demonstration data — not connected to live procurement centers or payment rails.",
    caseStudy: "Read KISH Case Study",
  },
  ta: {
    badge: "03 · DEMO · செயல்முறை மாதிரி மட்டுமே",
    title: "KISH இருமொழி வேளாண் கொள்முதல் ஆய்வகம்",
    subtitle:
      "விவசாயி பதிவு, நேரம் முன்பதிவு, வரிசை நிலை, எடை மற்றும் தரப் பதிவு, மற்றும் மின்னணு ரசீது உருவாக்கம் ஆகியவற்றை ஆங்கிலம் / தமிழ் மொழிகளில் காட்டுகிறது.",
    step1: "1. விவசாயி மற்றும் பயிர் பதிவு",
    farmerLabel: "விவசாயி பெயர்",
    villageLabel: "கொள்முதல் கிராமம்",
    cropLabel: "பயிர் தேர்வு",
    qtyLabel: "மதிப்பீட்டு அளவு (குவிண்டால்)",
    bookBtn: "கொள்முதல் நேரம் முன்பதிவு செய்க",
    step2: "2. எடை மேடை வரிசை மற்றும் தரப் பதிவு",
    queueAhead: "வரிசையில் உள்ள வாகனங்கள்",
    advanceBtn: "வரிசையை நகர்த்துக",
    weightLabel: "அளவிடப்பட்ட நிகர எடை (கிலோ)",
    moistureLabel: "ஈரப்பதம் (%)",
    gradeLabel: "தர நிலை",
    issueBtn: "கொள்முதல் ரசீது உருவாக்குக",
    step3: "3. மின்னணு கொள்முதல் ரசீது (DEMO)",
    resetBtn: "மீட்டமை",
    note: "உலாவி அளவிலான மாதிரி செயல்முறை — நேரடி கொள்முதல் நிலையம் அல்லது பணப் பரிமாற்றத்துடன் இணைக்கப்படவில்லை.",
    caseStudy: "KISH ஆய்வுக் கட்டுரை",
  },
} as const;

const CROPS = [
  { id: "paddy", en: "Paddy (Ponni)", ta: "நெல் (பொன்னி)", ratePerKg: 24 },
  { id: "turmeric", en: "Erode Turmeric", ta: "மஞ்சள் (ஈரோடு)", ratePerKg: 112 },
  { id: "maize", en: "Yellow Maize", ta: "மக்காச்சோளம்", ratePerKg: 22 },
  { id: "groundnut", en: "Groundnut Pods", ta: "நிலக்கடலை", ratePerKg: 64 },
];

export function KishWorkflowLab({ id = "kish-lab" }: { id?: string } = {}) {
  const [lang, setLang] = useState<Lang>("en");
  const [farmerName, setFarmerName] = useState("Aravindhan K.");
  const [village, setVillage] = useState("Kangeyam Collection Center");
  const [cropId, setCropId] = useState("paddy");
  const [estQuintals, setEstQuintals] = useState(12);

  const [bookedToken, setBookedToken] = useState<string | null>("KSH-042");
  const [queuePosition, setQueuePosition] = useState(2);
  const [measuredKg, setMeasuredKg] = useState(1180);
  const [moisturePct, setMoisturePct] = useState(13.2);
  const [grade, setGrade] = useState<"A" | "B" | "C">("A");
  const [receiptIssued, setReceiptIssued] = useState(false);

  const t = COPY[lang];
  const crop = CROPS.find((c) => c.id === cropId) ?? CROPS[0];
  const gradeMultiplier = grade === "A" ? 1 : grade === "B" ? 0.92 : 0.84;
  const demoTotalInr = Math.round(measuredKg * crop.ratePerKg * gradeMultiplier);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBookedToken(`KSH-${Math.floor(100 + Math.random() * 899)}`);
    setQueuePosition(3);
    setMeasuredKg(estQuintals * 100);
    setReceiptIssued(false);
  };

  const handleReset = () => {
    setFarmerName("Aravindhan K.");
    setVillage("Kangeyam Collection Center");
    setCropId("paddy");
    setEstQuintals(12);
    setBookedToken("KSH-042");
    setQueuePosition(2);
    setMeasuredKg(1180);
    setMoisturePct(13.2);
    setGrade("A");
    setReceiptIssued(false);
  };

  return (
    <div
      id={id || undefined}
      className="swiss-surface-paper scroll-mt-24 p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#CBD2DF] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="rounded border border-[#0035C5]/35 bg-[#FFFFFF] px-2 py-0.5 font-semibold uppercase tracking-wider text-[#0035C5]">
              {t.badge}
            </span>
            <Link
              href="/projects/kish"
              className="inline-flex items-center gap-1 font-medium text-[#0035C5] hover:underline"
            >
              <span>{t.caseStudy}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0F141C] sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#46505E]">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Select KISH Lab language"
            className="inline-flex rounded border border-[#CBD2DF] bg-[#E8ECF2] p-0.5"
          >
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
              className={`inline-flex min-h-[34px] items-center gap-1 rounded px-3 py-1 font-mono text-xs transition-colors ${
                lang === "en"
                  ? "bg-[#0F141C] font-semibold text-[#F3F5F8]"
                  : "text-[#46505E] hover:text-[#0F141C]"
              }`}
            >
              <Globe className="h-3 w-3" aria-hidden="true" />
              <span>English</span>
            </button>
            <button
              type="button"
              aria-pressed={lang === "ta"}
              onClick={() => setLang("ta")}
              className={`min-h-[34px] rounded px-3 py-1 font-mono text-xs transition-colors ${
                lang === "ta"
                  ? "bg-[#0F141C] font-semibold text-[#F3F5F8]"
                  : "text-[#46505E] hover:text-[#0F141C]"
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#CBD2DF] bg-[#F3F5F8] px-3 py-1.5 font-mono text-xs text-[#46505E] transition-colors hover:border-[#0F141C] hover:text-[#0F141C]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.resetBtn}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Step 1: Farmer & Crop Booking */}
        <form
          onSubmit={handleBook}
          className="min-w-0 space-y-3 rounded border border-[#CBD2DF] bg-[#E8ECF2] p-4 lg:col-span-4"
        >
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F141C]">
            <Sprout className="h-3.5 w-3.5 text-[#0035C5]" aria-hidden="true" />
            <span>{t.step1}</span>
          </div>

          <div>
            <label
              htmlFor="kish-farmer-name"
              className="block font-mono text-[11px] text-[#46505E]"
            >
              {t.farmerLabel}
            </label>
            <input
              id="kish-farmer-name"
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              className="mt-1 min-h-[38px] w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-2 text-xs text-[#0F141C] focus:border-[#0047FF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="kish-village"
              className="block font-mono text-[11px] text-[#46505E]"
            >
              {t.villageLabel}
            </label>
            <input
              id="kish-village"
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="mt-1 min-h-[38px] w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-2 text-xs text-[#0F141C] focus:border-[#0047FF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="kish-crop-select"
              className="block font-mono text-[11px] text-[#46505E]"
            >
              {t.cropLabel}
            </label>
            <select
              id="kish-crop-select"
              value={cropId}
              onChange={(e) => setCropId(e.target.value)}
              className="mt-1 min-h-[38px] w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-2 text-xs text-[#0F141C] focus:border-[#0047FF] focus:outline-none"
            >
              {CROPS.map((c) => (
                <option key={c.id} value={c.id}>
                  {lang === "ta" ? c.ta : c.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="kish-est-quintals"
              className="block font-mono text-[11px] text-[#46505E]"
            >
              {t.qtyLabel}: <strong className="text-[#0F141C]">{estQuintals}</strong>
            </label>
            <input
              id="kish-est-quintals"
              type="range"
              min={2}
              max={40}
              value={estQuintals}
              onChange={(e) => setEstQuintals(Number(e.target.value))}
              className="mt-1 w-full accent-[#0047FF]"
            />
          </div>

          <button
            type="submit"
            className="min-h-[40px] w-full rounded border border-[#0F141C] bg-[#0F141C] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F3F5F8] transition-colors hover:border-[#0047FF] hover:bg-[#0047FF]"
          >
            {t.bookBtn}
          </button>
        </form>

        {/* Step 2: Queue & Weight/Grade */}
        <div className="min-w-0 space-y-3 rounded border border-[#CBD2DF] bg-[#F3F5F8] p-4 lg:col-span-4">
          <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0035C5]">
            <span>{t.step2}</span>
            {bookedToken && (
              <span className="rounded border border-[#CBD2DF] bg-[#FFFFFF] px-2 py-0.5 text-[10px] text-[#0F141C]">
                #{bookedToken}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between rounded border border-[#CBD2DF] bg-[#FFFFFF] p-3">
            <div>
              <span className="block font-mono text-[10px] text-[#46505E]">
                {t.queueAhead}
              </span>
              <span className="font-display text-3xl font-bold text-[#0F141C]">
                {queuePosition}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setQueuePosition((q) => Math.max(0, q - 1))}
              disabled={queuePosition === 0}
              className="min-h-[36px] rounded border border-[#0F141C] bg-[#E8ECF2] px-3 py-1.5 font-mono text-xs font-medium text-[#0F141C] transition-colors hover:bg-[#0F141C] hover:text-[#F3F5F8] disabled:opacity-40"
            >
              {t.advanceBtn}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="kish-measured-kg"
                className="block font-mono text-[11px] text-[#46505E]"
              >
                {t.weightLabel}
              </label>
              <input
                id="kish-measured-kg"
                type="number"
                min={50}
                max={10000}
                value={measuredKg}
                onChange={(e) => setMeasuredKg(Number(e.target.value) || 0)}
                className="mt-1 min-h-[38px] w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-2 font-mono text-xs text-[#0F141C] focus:border-[#0047FF] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="kish-moisture-pct"
                className="block font-mono text-[11px] text-[#46505E]"
              >
                {t.moistureLabel}
              </label>
              <input
                id="kish-moisture-pct"
                type="number"
                step="0.1"
                min={5}
                max={35}
                value={moisturePct}
                onChange={(e) => setMoisturePct(Number(e.target.value) || 0)}
                className="mt-1 min-h-[38px] w-full rounded border border-[#CBD2DF] bg-[#FFFFFF] px-3 py-2 font-mono text-xs text-[#0F141C] focus:border-[#0047FF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block font-mono text-[11px] text-[#46505E]">
              {t.gradeLabel}
            </span>
            <div className="mt-1.5 flex gap-2">
              {(["A", "B", "C"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={grade === g}
                  onClick={() => setGrade(g)}
                  className={`min-h-[36px] flex-1 rounded border py-1.5 font-mono text-xs transition-colors ${
                    grade === g
                      ? "border-[#0F141C] bg-[#0F141C] font-semibold text-[#F3F5F8]"
                      : "border-[#CBD2DF] bg-[#FFFFFF] text-[#46505E] hover:border-[#0F141C]"
                  }`}
                >
                  Grade {g}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setReceiptIssued(true)}
            className="swiss-btn-primary min-h-[40px] w-full rounded border border-[#0047FF] bg-[#0047FF] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]"
          >
            {t.issueBtn}
          </button>
        </div>

        {/* Step 3: Digital Receipt Ledger */}
        <div className="min-w-0 flex flex-col justify-between rounded border border-[#CBD2DF] bg-[#E8ECF2] p-4 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F141C]">
              <Receipt
                className="h-3.5 w-3.5 text-[#0035C5]"
                aria-hidden="true"
              />
              <span>{t.step3}</span>
            </div>

            <div className="mt-3 space-y-2 rounded border border-dashed border-[#CBD2DF] bg-[#FFFFFF] p-4 font-mono text-xs">
              <div className="flex justify-between text-[#46505E]">
                <span>Token</span>
                <span className="font-semibold text-[#0F141C]">{bookedToken}</span>
              </div>
              <div className="flex justify-between text-[#46505E]">
                <span>Farmer</span>
                <span className="text-[#0F141C]">{farmerName}</span>
              </div>
              <div className="flex justify-between text-[#46505E]">
                <span>Center</span>
                <span className="truncate pl-2 text-[#0F141C]">{village}</span>
              </div>
              <div className="flex justify-between text-[#46505E]">
                <span>Crop</span>
                <span className="font-semibold text-[#0035C5]">
                  {lang === "ta" ? crop.ta : crop.en}
                </span>
              </div>
              <div className="flex justify-between text-[#46505E]">
                <span>Net / Grade</span>
                <span className="text-[#0F141C]">
                  {measuredKg} kg · Grade {grade} ({moisturePct}%)
                </span>
              </div>
              <div className="flex justify-between border-t border-[#CBD2DF] pt-2.5 text-sm font-bold text-[#0F141C]">
                <span>Demo Estimate</span>
                <span>₹{demoTotalInr.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {receiptIssued && (
              <div
                role="status"
                className="mt-3 flex items-center gap-2 rounded border border-[#0047FF] bg-[#0047FF] p-2.5 text-xs font-semibold text-[#FFFFFF]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === "ta"
                    ? "மாதிரி ரசீது உருவாக்கப்பட்டது."
                    : "Demonstration receipt generated in browser state."}
                </span>
              </div>
            )}
          </div>

          <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#46505E]">
            {t.note}
          </p>
        </div>
      </div>
    </div>
  );
}
