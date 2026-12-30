"use client";

export default function InvoicePrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="px-5 py-2 rounded-full bg-[#404040] text-[#0a0a0a] font-bold text-sm hover:bg-[#525252] transition-colors"
    >
      Print / Save PDF
    </button>
  );
}
