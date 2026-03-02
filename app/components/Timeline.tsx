"use client";

import { useEffect, useRef, useState } from "react";
import CodeBlock from "./CodeBlock";
import { useI18n, type TranslationKey } from "../i18n";

interface Project {
  id: string;
  hash: string;
  date: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  tags: string[];
  image?: string;
  showCode: boolean;
  code: { filename: string; content: string };
  links?: { github?: string; live?: string };
}

function useIsMd() {
  const [isMd, setIsMd] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsMd(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMd(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMd;
}

const GRADIENTS = [
  "bg-gradient-to-br from-[#bb9dbd]/15 via-[#1c1c24] to-[#b4d4cf]/8",
  "bg-gradient-to-br from-[#6e94b2]/15 via-[#1c1c24] to-[#bb9dbd]/8",
  "bg-gradient-to-br from-[#e0a363]/10 via-[#1c1c24] to-[#6e94b2]/8",
  "bg-gradient-to-br from-[#b4d4cf]/12 via-[#1c1c24] to-[#c48282]/8",
];

const PROJECTS: Project[] = [
  {
    id: "dragon-timer",
    hash: "a3f7b2c",
    date: "2025",
    titleKey: "dragonTimer",
    descriptionKey: "dragonTimerDesc",
    tags: ["TypeScript", "Electron", "Speedrunning"],
    showCode: true,
    code: {
      filename: "timer.ts",
      content: `class DragonTimer {
  private splits: Map<string, number> = new Map();
  private start: number = 0;

  begin() {
    this.start = performance.now();
    this.splits.clear();
  }

  split(name: string) {
    const elapsed = performance.now() - this.start;
    this.splits.set(name, elapsed);
    return this.format(elapsed);
  }

  private format(ms: number): string {
    const min = Math.floor(ms / 60000);
    const sec = ((ms % 60000) / 1000).toFixed(3);
    return \`\${min}:\${sec.padStart(6, "0")}\`;
  }
}`,
    },
    links: { github: "#" },
  },
  {
    id: "stronghold-finder",
    hash: "e9d4a1f",
    date: "2025",
    titleKey: "strongholdFinder",
    descriptionKey: "strongholdFinderDesc",
    tags: ["Python", "Math", "Minecraft"],
    showCode: true,
    code: {
      filename: "triangulate.py",
      content: `import math

def find_stronghold(x1, z1, angle1, x2, z2, angle2):
    """Triangulate stronghold from two eye throws."""
    a1 = math.radians(-angle1 + 90)
    a2 = math.radians(-angle2 + 90)

    t = (
        (z2 - z1) * math.cos(a2) - (x2 - x1) * math.sin(a2)
    ) / (
        math.sin(a1) * math.cos(a2) - math.cos(a1) * math.sin(a2)
    )

    sx = x1 + t * math.cos(a1)
    sz = z1 + t * math.sin(a1)

    return round(sx), round(sz)`,
    },
    links: { github: "#", live: "#" },
  },
  {
    id: "seed-analyzer",
    hash: "c82fe10",
    date: "2024",
    titleKey: "seedAnalyzer",
    descriptionKey: "seedAnalyzerDesc",
    tags: ["TypeScript", "Node.js", "Data Analysis"],
    showCode: true,
    code: {
      filename: "analyzer.ts",
      content: `interface SeedScore {
  spawn: number;
  fortress: number;
  stronghold: number;
  total: number;
}

function analyzeSeed(seed: bigint): SeedScore {
  const spawn = scoreSpawnBiome(seed);
  const fortress = scoreFortressDistance(seed);
  const stronghold = scoreStrongholdRing(seed);

  return {
    spawn,
    fortress,
    stronghold,
    total: spawn * 0.3 + fortress * 0.4 + stronghold * 0.3,
  };
}

// seeds scoring above 8.5 are run-worthy
const THRESHOLD = 8.5;`,
    },
    links: { github: "#" },
  },
  {
    id: "portfolio",
    hash: "f1a9d3b",
    date: "2025",
    titleKey: "thisPortfolio",
    descriptionKey: "thisPortfolioDesc",
    tags: ["Next.js", "React", "Canvas", "Tailwind"],
    showCode: true,
    code: {
      filename: "EnderParticles.tsx",
      content: `// spawn end portal particles
function spawnParticle() {
  particles.push({
    x: Math.random() * width,
    y: height + 10,
    size: Math.random() * 2.5 + 1,
    speedY: -(Math.random() * 1.2 + 0.4),
    opacity: Math.random() * 0.6 + 0.2,
    color: PORTAL_COLORS[
      Math.floor(Math.random() * PORTAL_COLORS.length)
    ],
  });
}`,
    },
    links: { github: "#", live: "#" },
  },
];

function ConnectorLine({ active }: { active: boolean }) {
  return (
    <div
      className={`hidden md:block absolute left-1/2 -translate-x-1/2 top-[80px] w-[56px] z-[5] transition-all duration-500 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <svg
        width="56"
        height="12"
        viewBox="0 0 56 12"
        fill="none"
        className="overflow-visible"
      >
        <circle cx="3" cy="6" r="2.5" fill="#141415" stroke="#bb9dbd" strokeWidth="1" opacity="0.5" />
        <line
          x1="6"
          y1="6"
          x2="50"
          y2="6"
          stroke="#bb9dbd"
          strokeWidth="1"
          strokeDasharray="4 3"
          opacity="0.35"
        />
        <circle cx="53" cy="6" r="2.5" fill="#141415" stroke="#bb9dbd" strokeWidth="1" opacity="0.5" />
      </svg>
    </div>
  );
}

export default function Timeline() {
  const { t } = useI18n();
  const [visible, setVisible] = useState<Set<string>>(new Set());
  const [activated, setActivated] = useState<Set<string>>(new Set());
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const isMd = useIsMd();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    itemRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activate = (id: string) => {
    setActivated((prev) => {
      if (prev.has(id)) return prev;
      return new Set([...prev, id]);
    });
  };

  return (
    <section className="px-4 sm:px-6 py-16 max-w-5xl mx-auto">
      <div className="mb-12 md:text-center">
        <h2
          className="text-lg text-[#7fa563]"
          style={{ textShadow: "0 0 12px rgba(127,165,99,0.3)" }}
        >
          <span className="text-[#606079]">// </span>{t("projects")}
        </h2>
      </div>

      <div className="relative">
        {/* timeline line — left on mobile, center on desktop */}
        <div className="absolute left-[11px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-[#bb9dbd] via-[#252530] to-transparent" />

        {PROJECTS.map((project, i) => {
          const isLeft = i % 2 === 0;
          const isActive = activated.has(project.id);

          return (
            <div
              key={project.id}
              id={project.id}
              ref={(el) => {
                if (el) itemRefs.current.set(project.id, el);
              }}
              className={`relative mb-16 transition-all duration-700 ${
                visible.has(project.id)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
              onMouseEnter={() => activate(project.id)}
            >
              {/* ender eye dot */}
              <div className="absolute left-[4px] top-2 md:left-1/2 md:-translate-x-1/2 w-[15px] h-[15px] rounded-full bg-[#141415] border-2 border-[#bb9dbd] shadow-[0_0_10px_rgba(187,157,189,0.35)] z-10">
                <div className="absolute inset-[3px] rounded-full bg-[#b4d4cf]" />
              </div>

              {/* connector line across the timeline gap */}
              {project.showCode && (
                <ConnectorLine active={isActive} />
              )}

              {/* desktop: two-column row for card + code */}
              <div className="md:flex md:gap-14">
                {/* left column */}
                <div className="md:w-[calc(50%-28px)]">
                  {isLeft ? (
                    <div className="pl-10 md:pl-0">
                      <div className="flex items-center gap-3 mb-3 text-xs">
                        <span className="text-[#e0a363] font-mono">
                          {project.hash}
                        </span>
                        <span className="text-[#252530]">|</span>
                        <span className="text-[#606079]">{project.date}</span>
                      </div>

                      <div className="group bg-[#1c1c24] rounded-lg border border-[#252530] overflow-hidden hover:border-[#bb9dbd]/30 transition-all duration-300">
                        <div className="h-40 overflow-hidden">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={t(project.titleKey)}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div
                              className={`h-full ${GRADIENTS[i % GRADIENTS.length]}`}
                            />
                          )}
                        </div>

                        <div className="p-4 sm:p-5">
                          <h3 className="text-base font-bold text-[#cdcdcd] mb-2">
                            {t(project.titleKey)}
                          </h3>
                          <p className="text-sm text-[#878787] mb-4 leading-relaxed">
                            {t(project.descriptionKey)}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded bg-[#6e94b2]/10 text-[#aeaed1] border border-[#6e94b2]/15"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {project.showCode && !isMd && (
                            <>
                              <p className="text-[10px] text-[#606079] mt-2 opacity-100 group-hover:opacity-0 transition-opacity duration-300 h-4 overflow-hidden group-hover:h-0">
                                {t("hoverToViewCode")}
                              </p>
                              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                                <div className="overflow-hidden">
                                  <div className="pt-3">
                                    <CodeBlock
                                      filename={project.code.filename}
                                      code={project.code.content}
                                    />
                                  </div>
                                </div>
                              </div>
                            </>
                          )}

                          {project.showCode && isMd && !isActive && (
                            <p className="text-[10px] text-[#606079] mt-2">
                              {t("hoverToViewCode")}
                            </p>
                          )}

                          <div className="flex gap-4 mt-4">
                            {project.links?.github && (
                              <a
                                href={project.links.github}
                                className="text-xs text-[#606079] hover:text-[#b4d4cf] transition-colors"
                              >
                                [github]
                              </a>
                            )}
                            {project.links?.live && (
                              <a
                                href={project.links.live}
                                className="text-xs text-[#606079] hover:text-[#b4d4cf] transition-colors"
                              >
                                [live]
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* code panel for right-side cards appears in left column */
                    <div className="hidden md:block">
                      <div
                        className={`pt-8 transition-all duration-500 ease-in-out ${
                          isActive
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 translate-x-4 pointer-events-none"
                        }`}
                      >
                        {project.showCode && (
                          <CodeBlock
                            filename={project.code.filename}
                            code={project.code.content}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* right column */}
                <div className="md:w-[calc(50%-28px)]">
                  {!isLeft ? (
                    <div className="pl-10 md:pl-0">
                      <div className="flex items-center gap-3 mb-3 text-xs">
                        <span className="text-[#e0a363] font-mono">
                          {project.hash}
                        </span>
                        <span className="text-[#252530]">|</span>
                        <span className="text-[#606079]">{project.date}</span>
                      </div>

                      <div className="group bg-[#1c1c24] rounded-lg border border-[#252530] overflow-hidden hover:border-[#bb9dbd]/30 transition-all duration-300">
                        <div className="h-40 overflow-hidden">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={t(project.titleKey)}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div
                              className={`h-full ${GRADIENTS[i % GRADIENTS.length]}`}
                            />
                          )}
                        </div>

                        <div className="p-4 sm:p-5">
                          <h3 className="text-base font-bold text-[#cdcdcd] mb-2">
                            {t(project.titleKey)}
                          </h3>
                          <p className="text-sm text-[#878787] mb-4 leading-relaxed">
                            {t(project.descriptionKey)}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded bg-[#6e94b2]/10 text-[#aeaed1] border border-[#6e94b2]/15"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {project.showCode && !isMd && (
                            <>
                              <p className="text-[10px] text-[#606079] mt-2 opacity-100 group-hover:opacity-0 transition-opacity duration-300 h-4 overflow-hidden group-hover:h-0">
                                {t("hoverToViewCode")}
                              </p>
                              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                                <div className="overflow-hidden">
                                  <div className="pt-3">
                                    <CodeBlock
                                      filename={project.code.filename}
                                      code={project.code.content}
                                    />
                                  </div>
                                </div>
                              </div>
                            </>
                          )}

                          {project.showCode && isMd && !isActive && (
                            <p className="text-[10px] text-[#606079] mt-2">
                              {t("hoverToViewCode")}
                            </p>
                          )}

                          <div className="flex gap-4 mt-4">
                            {project.links?.github && (
                              <a
                                href={project.links.github}
                                className="text-xs text-[#606079] hover:text-[#b4d4cf] transition-colors"
                              >
                                [github]
                              </a>
                            )}
                            {project.links?.live && (
                              <a
                                href={project.links.live}
                                className="text-xs text-[#606079] hover:text-[#b4d4cf] transition-colors"
                              >
                                [live]
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* code panel for left-side cards appears in right column */
                    <div className="hidden md:block">
                      <div
                        className={`pt-8 transition-all duration-500 ease-in-out ${
                          isActive
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-4 pointer-events-none"
                        }`}
                      >
                        {project.showCode && (
                          <CodeBlock
                            filename={project.code.filename}
                            code={project.code.content}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
