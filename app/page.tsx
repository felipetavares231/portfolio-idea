"use client";

import Achievements from "./components/Achievements";
import CursorTrail from "./components/CursorTrail";
import EnderParticles from "./components/EnderParticles";
import LangToggle from "./components/LangToggle";
import Skills from "./components/Skills";
import TerminalHero from "./components/TerminalHero";
import Timeline from "./components/Timeline";
import XpBar from "./components/XpBar";
import { I18nProvider, useI18n } from "./i18n";

function HomeContent() {
  const { t } = useI18n();

  return (
    <div className="relative min-h-screen bg-[#141415]">
      <EnderParticles />
      <CursorTrail />
      <XpBar />
      <LangToggle />

      <div className="relative z-10">
        <TerminalHero />

        <div className="max-w-5xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#bb9dbd]/20 to-transparent" />
        </div>

        <Skills />

        <div className="max-w-5xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#6e94b2]/15 to-transparent" />
        </div>

        <Timeline />

        <div className="max-w-5xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#bb9dbd]/20 to-transparent" />
        </div>

        <Achievements />

        <footer className="text-center py-14 text-xs text-[#606079] border-t border-[#252530]">
          <p>
            {t("footerBuilt")}
            <span className="text-[#bb9dbd] mx-1">{"///"}</span>
            {t("footerDesigned")}
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-[#b4d4cf] transition-colors">
              [github]
            </a>
            <a href="#" className="hover:text-[#b4d4cf] transition-colors">
              [twitter]
            </a>
            <a href="#" className="hover:text-[#b4d4cf] transition-colors">
              [discord]
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <I18nProvider>
      <HomeContent />
    </I18nProvider>
  );
}
