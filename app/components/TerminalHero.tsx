"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";

const PROMPT = (
  <>
    <span className="text-[#7fa563]">{">"} </span>
    <span className="text-[#6e94b2]">~/portfolio</span>
    <span className="text-[#cdcdcd]"> $ </span>
  </>
);

export default function TerminalHero() {
  const { t, locale } = useI18n();
  const [lines, setLines] = useState<
    Array<{ text: string; isCommand: boolean }>
  >([]);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);
  const [completed, setCompleted] = useState(false);
  const mounted = useRef(true);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    mounted.current = true;

    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const typeText = async (text: string) => {
      for (let i = 0; i <= text.length; i++) {
        if (!mounted.current) return;
        setTyping(text.slice(0, i));
        await sleep(35 + Math.random() * 45);
      }
    };

    const addLine = (text: string, isCommand: boolean) => {
      if (!mounted.current) return;
      setLines((prev) => [...prev, { text, isCommand }]);
    };

    const run = async () => {
      await sleep(600);

      await typeText("whoami");
      await sleep(250);
      if (!mounted.current) return;
      setTyping("");
      addLine("whoami", true);
      addLine(t("terminalWhoami"), false);
      await sleep(500);

      await typeText("cat about.txt");
      await sleep(250);
      if (!mounted.current) return;
      setTyping("");
      addLine("cat about.txt", true);
      addLine(t("terminalAbout"), false);
      await sleep(500);

      await typeText("ls projects/");
      await sleep(250);
      if (!mounted.current) return;
      setTyping("");
      addLine("ls projects/", true);
      addLine(t("terminalScroll"), false);

      setDone(true);
    };

    run();
    return () => {
      mounted.current = false;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleComplete = () => {
      setCompleted(true);
    };
    window.addEventListener("xp-complete", handleComplete);
    return () => window.removeEventListener("xp-complete", handleComplete);
  }, []);

  useEffect(() => {
    if (!completed) return;
    mounted.current = true;

    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const typeText = async (text: string) => {
      for (let i = 0; i <= text.length; i++) {
        if (!mounted.current) return;
        setTyping(text.slice(0, i));
        await sleep(35 + Math.random() * 45);
      }
    };

    const addLine = (text: string, isCommand: boolean) => {
      if (!mounted.current) return;
      setLines((prev) => [...prev, { text, isCommand }]);
    };

    const run = async () => {
      await sleep(1800);

      setLines([]);
      setDone(false);
      setTyping("");

      await sleep(400);

      await typeText("echo 'thank you'");
      await sleep(300);
      if (!mounted.current) return;
      setTyping("");
      addLine("echo 'thank you'", true);
      addLine(t("terminalThankYou"), false);
      await sleep(600);

      await typeText("cat socials.txt");
      await sleep(300);
      if (!mounted.current) return;
      setTyping("");
      addLine("cat socials.txt", true);
      addLine(
        "github    → github.com/tavares\ntwitter   → @tavares\ndiscord   → tavares",
        false,
      );
      await sleep(500);

      await typeText("exit");
      await sleep(300);
      if (!mounted.current) return;
      setTyping("");
      addLine("exit", true);
      addLine(t("terminalGG"), false);

      setDone(true);
    };

    run();
    return () => {
      mounted.current = false;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completed]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-2xl">
        <div className="rounded-lg border border-[#252530] overflow-hidden shadow-[0_0_40px_rgba(110,148,178,0.1)]">
          {/* title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1c1c24] border-b border-[#252530]">
            <div className="w-3 h-3 rounded-full bg-[#d8647e]" />
            <div className="w-3 h-3 rounded-full bg-[#f3be7c]" />
            <div className="w-3 h-3 rounded-full bg-[#7fa563]" />
            <span className="ml-2 text-xs text-[#606079]">
              tavares@portfolio:~
            </span>
          </div>

          {/* terminal body */}
          <div className="bg-[#141415] p-5 sm:p-6 font-mono text-sm leading-relaxed min-h-[280px]">
            {lines.map((line, i) => (
              <div key={i} className="mb-1">
                {line.isCommand ? (
                  <div>
                    {PROMPT}
                    <span className="text-[#cdcdcd]">{line.text}</span>
                  </div>
                ) : (
                  <div className="text-[#878787] whitespace-pre-wrap pl-2 mb-2">
                    {line.text}
                  </div>
                )}
              </div>
            ))}

            {!done && (
              <div>
                {PROMPT}
                <span className="text-[#cdcdcd]">{typing}</span>
                <span className="cursor-blink text-[#7fa563]">▋</span>
              </div>
            )}

            {done && (
              <div>
                {PROMPT}
                <span className="cursor-blink text-[#7fa563]">▋</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {!completed && (
        <div className="mt-12 text-[#606079] text-xs flex flex-col items-center gap-2 bounce-down">
          <span>{t("scroll")}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </div>
      )}
    </section>
  );
}
