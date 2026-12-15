"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Globe, Receipt, RotateCcw, Sprout } from "lucide-react";

type Lang = "en" | "ta";

const COPY = {
  en: {
    badge: "INTERACTIVE SIMULATION · DEMONSTRATION DATA ONLY",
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
    step3: "3. Digital Procurement Receipt (Demo)",
    resetBtn: "Reset Demo",
    note: "Simulated local demonstration data — not connected to live procurement centers or payment rails.",
    caseStudy: "Read KISH Case Study",
  },
  ta: {
    badge: "செயல்முறை மாதிரி · மாதிரி தரவு மட்டுமே",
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
    step3: "3. மின்னணு கொள்முதல் ரசீது (மாதிரி)",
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

export function KishWorkflowLab() {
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
      id="kish-lab"
      className="rounded-2xl border border-[#263449] bg-[#121D2E]/90 p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#263449] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded bg-[#4ADE80]/15 px-2 py-0.5 text-[#4ADE80]">
              {t.badge}
            </span>
            <Link
              href="/projects/kish"
              className="inline-flex items-center gap-1 text-[#67E8F9] hover:underline"
            >
              <span>{t.caseStudy}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
            {t.title}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#9AA9BD]">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Select KISH Lab language"
            className="inline-flex rounded-lg border border-[#263449] bg-[#080D18] p-1"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-mono text-xs ${
                lang === "en"
                  ? "bg-[#121D2E] text-[#67E8F9]"
                  : "text-[#9AA9BD] hover:text-[#F8FAFC]"
              }`}
            >
              <Globe className="h-3 w-3" />
              <span>English</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("ta")}
              className={`rounded px-2.5 py-1 font-mono text-xs ${
                lang === "ta"
                  ? "bg-[#121D2E] text-[#67E8F9]"
                  : "text-[#9AA9BD] hover:text-[#F8FAFC]"
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#263449] bg-[#080D18] px-3 py-1.5 font-mono text-xs text-[#9AA9BD] hover:text-[#F8FAFC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.resetBtn}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Step 1: Farmer & Crop Booking */}
        <form
          onSubmit={handleBook}
          className="min-w-0 space-y-3 rounded-xl border border-[#263449] bg-[#080D18]/85 p-4 lg:col-span-4"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#4ADE80]">
            <Sprout className="h-3.5 w-3.5" />
            <span>{t.step1}</span>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#9AA9BD]">
              {t.farmerLabel}
            </label>
            <input
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#263449] bg-[#121D2E] px-3 py-2 text-xs text-[#F8FAFC]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#9AA9BD]">
              {t.villageLabel}
            </label>
            <input
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#263449] bg-[#121D2E] px-3 py-2 text-xs text-[#F8FAFC]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#9AA9BD]">
              {t.cropLabel}
            </label>
            <select
              value={cropId}
              onChange={(e) => setCropId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#263449] bg-[#121D2E] px-3 py-2 text-xs text-[#F8FAFC]"
            >
              {CROPS.map((c) => (
                <option key={c.id} value={c.id}>
                  {lang === "ta" ? c.ta : c.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-[#9AA9BD]">
              {t.qtyLabel}: {estQuintals}
            </label>
            <input
              type="range"
              min={2}
              max={40}
              value={estQuintals}
              onChange={(e) => setEstQuintals(Number(e.target.value))}
              className="mt-1 w-full accent-[#4ADE80]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#4ADE80] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#86efac]"
          >
            {t.bookBtn}
          </button>
        </form>

        {/* Step 2: Queue & Weight/Grade */}
        <div className="min-w-0 space-y-3 rounded-xl border border-[#263449] bg-[#080D18]/85 p-4 lg:col-span-4">
          <div className="flex items-center justify-between font-mono text-xs uppercase text-[#67E8F9]">
            <span>{t.step2}</span>
            {bookedToken && (
              <span className="rounded bg-[#121D2E] px-2 py-0.5 text-[11px]">
                #{bookedToken}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-[#263449] bg-[#121D2E] p-3">
            <div>
              <span className="block font-mono text-[10px] text-[#9AA9BD]">
                {t.queueAhead}
              </span>
              <span className="font-display text-xl font-bold text-[#F8FAFC]">
                {queuePosition}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setQueuePosition((q) => Math.max(0, q - 1))}
              disabled={queuePosition === 0}
              className="rounded-md border border-[#263449] bg-[#080D18] px-3 py-1.5 font-mono text-xs text-[#67E8F9] disabled:opacity-40"
            >
              {t.advanceBtn}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-mono text-[11px] text-[#9AA9BD]">
                {t.weightLabel}
              </label>
              <input
                type="number"
                min={50}
                max={10000}
                value={measuredKg}
                onChange={(e) => setMeasuredKg(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-[#263449] bg-[#121D2E] px-3 py-2 font-mono text-xs text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-[#9AA9BD]">
                {t.moistureLabel}
              </label>
              <input
                type="number"
                step="0.1"
                min={5}
                max={35}
                value={moisturePct}
                onChange={(e) => setMoisturePct(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-[#263449] bg-[#121D2E] px-3 py-2 font-mono text-xs text-[#F8FAFC]"
              />
            </div>
          </div>

          <div>
            <span className="block font-mono text-[11px] text-[#9AA9BD]">
              {t.gradeLabel}
            </span>
            <div className="mt-1.5 flex gap-2">
              {(["A", "B", "C"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={`flex-1 rounded-md border py-1.5 font-mono text-xs ${
                    grade === g
                      ? "border-[#67E8F9] bg-[#121D2E] text-[#67E8F9]"
                      : "border-[#263449] bg-[#0E1625] text-[#9AA9BD]"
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
            className="w-full rounded-lg bg-[#67E8F9] px-4 py-2 text-xs font-semibold text-[#080D18] hover:bg-[#a5f3fc]"
          >
            {t.issueBtn}
          </button>
        </div>

        {/* Step 3: Digital Receipt */}
        <div className="min-w-0 flex flex-col justify-between rounded-xl border border-[#263449] bg-[#080D18]/95 p-4 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#A78BFA]">
              <Receipt className="h-3.5 w-3.5" />
              <span>{t.step3}</span>
            </div>

            <div className="mt-3 space-y-2 rounded-lg border border-[#263449] bg-[#121D2E]/80 p-3.5 font-mono text-xs">
              <div className="flex justify-between text-[#9AA9BD]">
                <span>Token</span>
                <span className="text-[#F8FAFC]">{bookedToken}</span>
              </div>
              <div className="flex justify-between text-[#9AA9BD]">
                <span>Farmer</span>
                <span className="text-[#F8FAFC]">{farmerName}</span>
              </div>
              <div className="flex justify-between text-[#9AA9BD]">
                <span>Center</span>
                <span className="truncate pl-2 text-[#F8FAFC]">{village}</span>
              </div>
              <div className="flex justify-between text-[#9AA9BD]">
                <span>Crop</span>
                <span className="text-[#67E8F9]">
                  {lang === "ta" ? crop.ta : crop.en}
                </span>
              </div>
              <div className="flex justify-between text-[#9AA9BD]">
                <span>Net / Grade</span>
                <span className="text-[#F8FAFC]">
                  {measuredKg} kg · Grade {grade} ({moisturePct}%)
                </span>
              </div>
              <div className="flex justify-between border-t border-[#263449] pt-2 text-sm font-bold text-[#4ADE80]">
                <span>Demo Estimate</span>
                <span>₹{demoTotalInr.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {receiptIssued && (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#4ADE80]/40 bg-[#4ADE80]/10 p-2.5 text-xs text-[#4ADE80]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  {lang === "ta"
                    ? "மாதிரி ரசீது உருவாக்கப்பட்டது."
                    : "Demonstration receipt generated in browser state."}
                </span>
              </div>
            )}
          </div>

          <p className="mt-3 font-mono text-[11px] text-[#9AA9BD]">{t.note}</p>
        </div>
      </div>
    </div>
  );
}
