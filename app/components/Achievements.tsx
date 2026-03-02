"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n, type TranslationKey } from "../i18n";

interface Achievement {
  icon: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  color: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    icon: "⚔",
    titleKey: "achDragonSlayer",
    descriptionKey: "achDragonSlayerDesc",
    color: "#bb9dbd",
  },
  {
    icon: "⛏",
    titleKey: "achOpenSource",
    descriptionKey: "achOpenSourceDesc",
    color: "#6e94b2",
  },
  {
    icon: "🧱",
    titleKey: "achMasterBuilder",
    descriptionKey: "achMasterBuilderDesc",
    color: "#e0a363",
  },
  {
    icon: "⚡",
    titleKey: "achRedstone",
    descriptionKey: "achRedstoneDesc",
    color: "#c48282",
  },
  {
    icon: "🗺",
    titleKey: "achCartographer",
    descriptionKey: "achCartographerDesc",
    color: "#b4d4cf",
  },
  {
    icon: "🌐",
    titleKey: "achPortalLinker",
    descriptionKey: "achPortalLinkerDesc",
    color: "#9B30FF",
  },
];

function AdvancementCard({
  achievement,
  visible,
  delay,
}: {
  achievement: Achievement;
  visible: boolean;
  delay: number;
}) {
  const { t } = useI18n();

  return (
    <div
      className={`mc-advancement transition-all duration-600 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="mc-advancement-icon"
        style={{
          borderColor: `${achievement.color}50`,
          boxShadow: `0 0 10px ${achievement.color}20`,
        }}
      >
        <span className="text-lg leading-none">{achievement.icon}</span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] text-[#7fa563] mb-0.5 uppercase tracking-wider">
          {t("advancementMade")}
        </p>
        <p
          className="text-sm font-bold truncate"
          style={{ color: achievement.color }}
        >
          {t(achievement.titleKey)}
        </p>
        <p className="text-xs text-[#878787] mt-0.5 leading-relaxed">
          {t(achievement.descriptionKey)}
        </p>
      </div>
    </div>
  );
}

export default function Achievements() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="px-4 sm:px-6 py-16 max-w-5xl mx-auto">
      <div className="mb-10 md:text-center">
        <h2
          className="text-lg text-[#7fa563]"
          style={{ textShadow: "0 0 12px rgba(127,165,99,0.3)" }}
        >
          <span className="text-[#606079]">// </span>{t("advancements")}
        </h2>
        <p className="text-xs text-[#606079] mt-2 md:text-center">
          {t("advancementsSub")}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ACHIEVEMENTS.map((a, i) => (
          <AdvancementCard
            key={a.titleKey}
            achievement={a}
            visible={visible}
            delay={i * 100}
          />
        ))}
      </div>
    </section>
  );
}
