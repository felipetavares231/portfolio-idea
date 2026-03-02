"use client";

import { useI18n, type Locale } from "../i18n";

const OPTIONS: { value: Locale; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "pt", label: "PT" },
];

export default function LangToggle() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-1">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setLocale(opt.value)}
          className={`text-[10px] font-bold px-2 py-1 border transition-all duration-200 ${
            locale === opt.value
              ? "border-[#bb9dbd]/40 text-[#bb9dbd] bg-[#1c1c24]"
              : "border-[#252530] text-[#606079] bg-[#141415] hover:border-[#606079]/40 hover:text-[#878787]"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
