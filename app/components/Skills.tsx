"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n, type TranslationKey } from "../i18n";

interface Skill {
  name: string;
  loreKey: TranslationKey;
  icon: ReactNode;
  color: string;
  level: number;
}

function TSIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <rect width="24" height="24" rx="2" fill="#3178c6" />
      <path d="M5.5 12.5h5v1.2H9.2V19H7.8v-5.3H5.5v-1.2Zm6.2 .3c0-.1.3-.6 1-1s1.3-.5 2.2-.5c.8 0 1.5.1 2 .4s.8.7 1 1.2c.1.3.2.8.2 1.5V18c0 .3 0 .6.1.9h-1.4l-.1-.8c-.4.4-.7.6-1 .8-.4.1-.8.2-1.2.2-.7 0-1.3-.2-1.7-.6-.4-.4-.6-.9-.6-1.5 0-.8.3-1.4.9-1.8.4-.2 1-.4 1.8-.4h1.7v-.4c0-.4-.1-.7-.4-.9-.2-.2-.6-.3-1-.3-.5 0-.8.1-1.1.3-.2.2-.4.5-.4.7l-1.4-.1Zm4.9 2.4h-1.3c-.5 0-.9.1-1.1.2-.4.2-.5.5-.5.9s.1.6.3.8.5.3.9.3c.5 0 1-.2 1.3-.5.3-.3.4-.7.4-1.1v-.6Z" fill="white" />
    </svg>
  );
}

function JSIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <rect width="24" height="24" rx="2" fill="#f0db4f" />
      <path d="M7 17.5c.3.5.6.9 1.2.9.5 0 .8-.2.8-.8v-5.1h1.5v5.2c0 1.3-.8 1.9-1.9 1.9-1 0-1.6-.5-1.9-1.2l1-.7-.7-.2Zm4.5-.3c.4.6.8 1 1.6 1 .7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.2-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.3-2.1.9 0 1.5.3 2 1l-1.1.8c-.2-.4-.5-.6-1-.6-.4 0-.7.3-.7.6 0 .5.3.7 1 .9l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.4-1.1 2.2-2.6 2.2-1.5 0-2.4-.7-2.8-1.6l1.2-.4Z" fill="#323330" />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61dafb" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1" fill="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1" fill="none" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1" fill="none" transform="rotate(120 12 12)" />
    </svg>
  );
}

function ReactNativeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <circle cx="12" cy="12" r="1.8" fill="#61dafb" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61dafb" strokeWidth="0.9" fill="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61dafb" strokeWidth="0.9" fill="none" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61dafb" strokeWidth="0.9" fill="none" transform="rotate(120 12 12)" />
      <rect x="5" y="18" width="14" height="2.5" rx="1" fill="#61dafb" opacity="0.3" />
    </svg>
  );
}

function ExpoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <path d="M12 3L3 19.5c0 .8.6 1.5 1.4 1.5h15.2c.8 0 1.4-.7 1.4-1.5L12 3Z" fill="none" stroke="#cdcdcd" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M12 7l-5.5 11.5h11L12 7Z" fill="#cdcdcd" opacity="0.15" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <circle cx="12" cy="12" r="10.5" stroke="#cdcdcd" strokeWidth="1" />
      <path d="M8 8v8l9-8" fill="#cdcdcd" />
      <line x1="16" y1="8" x2="16" y2="16" stroke="#cdcdcd" strokeWidth="1.5" />
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <path d="M12 2.5L3.5 7.5v9l8.5 5 8.5-5v-9L12 2.5Z" stroke="#68a063" strokeWidth="1" fill="none" />
      <path d="M12 7.5L7 10.5v5l5 2.8 5-2.8v-5L12 7.5Z" fill="#68a063" opacity="0.3" />
      <path d="M12 7.5v10.3" stroke="#68a063" strokeWidth="0.8" />
    </svg>
  );
}

function TailwindIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <path d="M7.5 9.5c.8-2.7 2.5-4 5-4 3.7 0 4.2 2.8 6 3.3 1.2.3 2.3-.1 3.2-1.3-.8 2.7-2.5 4-5 4-3.7 0-4.2-2.8-6-3.3-1.2-.3-2.3.1-3.2 1.3Z" fill="#38bdf8" />
      <path d="M3.3 15.5c.8-2.7 2.5-4 5-4 3.7 0 4.2 2.8 6 3.3 1.2.3 2.3-.1 3.2-1.3-.8 2.7-2.5 4-5 4-3.7 0-4.2-2.8-6-3.3-1.2-.3-2.3.1-3.2 1.3Z" fill="#38bdf8" />
    </svg>
  );
}

function GitIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <path d="M22.2 11.2l-9.4-9.4c-.4-.4-1.1-.4-1.6 0l-2 2 2.5 2.5c.5-.2 1.1-.1 1.5.3.4.4.5 1 .3 1.5l2.4 2.4c.5-.2 1.1-.1 1.5.3.6.6.6 1.5 0 2.1-.6.6-1.5.6-2.1 0-.4-.4-.5-1.1-.3-1.6l-2.2-2.2v5.8c.2.1.3.2.4.3.6.6.6 1.5 0 2.1-.6.6-1.5.6-2.1 0-.6-.6-.6-1.5 0-2.1.2-.2.4-.3.6-.4v-5.9c-.2-.1-.4-.2-.6-.4-.4-.4-.5-1.1-.3-1.6L8.5 4.4l-6.7 6.7c-.4.4-.4 1.1 0 1.6l9.4 9.4c.4.4 1.1.4 1.6 0l9.4-9.4c.4-.4.4-1.1 0-1.5Z" fill="#f05032" />
    </svg>
  );
}

function PostgresIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path fill="#336791" d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698z" />
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <path d="M12 2c-1.7 0-3 .2-4 .5-.8.3-1.5.8-1.5 1.8v2.5h5v.7H5.2C4 7.5 3 9 3 11c0 2 1 3.5 2.2 3.5h1.3V12c0-1.4 1.2-2.5 2.7-2.5H14c1.1 0 2-.9 2-2V4.3c0-1-.9-1.8-2-2.1C13.2 2.1 12.5 2 12 2Zm-2.8 1.5c.4 0 .8.3.8.8s-.4.8-.8.8-.8-.3-.8-.8.3-.8.8-.8Z" fill="#4B8BBE" />
      <path d="M12 22c1.7 0 3-.2 4-.5.8-.3 1.5-.8 1.5-1.8v-2.5h-5v-.7h6.3c1.2 0 2.2-1.5 2.2-3.5 0-2-1-3.5-2.2-3.5h-1.3V12c0 1.4-1.2 2.5-2.7 2.5H10c-1.1 0-2 .9-2 2v3.2c0 1 .9 1.8 2 2.1.8.1 1.5.2 2 .2Zm2.8-1.5c-.4 0-.8-.3-.8-.8s.4-.8.8-.8.8.3.8.8-.3.8-.8.8Z" fill="#f0db4f" />
    </svg>
  );
}

function LinuxIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path fill="#f5c542" d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139z" />
    </svg>
  );
}

function CIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path fill="#5C6BC0" d="M16.5921 9.1962s-.354-3.298-3.627-3.39c-3.2741-.09-4.9552 2.474-4.9552 6.14 0 3.6651 1.858 6.5972 5.0451 6.5972 3.184 0 3.5381-3.665 3.5381-3.665l6.1041.365s.36 3.31-2.196 5.836c-2.552 2.5241-5.6901 2.9371-7.8762 2.9201-2.19-.017-5.2261.034-8.1602-2.97-2.938-3.0101-3.436-5.9302-3.436-8.8002 0-2.8701.556-6.6702 4.047-9.5502C7.444.72 9.849 0 12.254 0c10.0422 0 10.7172 9.2602 10.7172 9.2602z" />
    </svg>
  );
}

function AsmIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="#a0a0a0" strokeWidth="1" fill="none" />
      <line x1="5" y1="9" x2="19" y2="9" stroke="#a0a0a0" strokeWidth="0.6" opacity="0.4" />
      <line x1="5" y1="12" x2="15" y2="12" stroke="#a0a0a0" strokeWidth="0.6" opacity="0.4" />
      <line x1="5" y1="15" x2="17" y2="15" stroke="#a0a0a0" strokeWidth="0.6" opacity="0.4" />
      <text x="6" y="14.5" fontSize="6" fill="#a0a0a0" fontFamily="monospace" opacity="0.8">ASM</text>
    </svg>
  );
}

const SKILLS: Skill[] = [
  { name: "TypeScript", loreKey: "skillTypescript", icon: <TSIcon />, color: "#3178c6", level: 100 },
  { name: "JavaScript", loreKey: "skillJavascript", icon: <JSIcon />, color: "#f0db4f", level: 100 },
  { name: "React", loreKey: "skillReact", icon: <ReactIcon />, color: "#61dafb", level: 100 },
  { name: "React Native", loreKey: "skillReactNative", icon: <ReactNativeIcon />, color: "#61dafb", level: 100 },
  { name: "Next.js", loreKey: "skillNextjs", icon: <NextIcon />, color: "#cdcdcd", level: 100 },
  { name: "Node.js", loreKey: "skillNode", icon: <NodeIcon />, color: "#68a063", level: 100 },
  { name: "Git", loreKey: "skillGit", icon: <GitIcon />, color: "#f05032", level: 100 },
  { name: "Expo", loreKey: "skillExpo", icon: <ExpoIcon />, color: "#cdcdcd", level: 90 },
  { name: "Tailwind", loreKey: "skillTailwind", icon: <TailwindIcon />, color: "#38bdf8", level: 85 },
  { name: "Linux", loreKey: "skillLinux", icon: <LinuxIcon />, color: "#f5c542", level: 75 },
  { name: "Python", loreKey: "skillPython", icon: <PythonIcon />, color: "#4B8BBE", level: 65 },
  { name: "Postgres", loreKey: "skillPostgres", icon: <PostgresIcon />, color: "#336791", level: 60 },
  { name: "C", loreKey: "skillC", icon: <CIcon />, color: "#5C6BC0", level: 35 },
  { name: "Assembly", loreKey: "skillAssembly", icon: <AsmIcon />, color: "#a0a0a0", level: 10 },
];

function SkillCard({
  skill,
  visible,
  delay,
}: {
  skill: Skill;
  visible: boolean;
  delay: number;
}) {
  const { t } = useI18n();

  return (
    <div
      className={`skill-card transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="skill-card-icon">
        {skill.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2 mb-0.5">
          <span className="text-xs font-bold truncate" style={{ color: skill.color }}>
            {skill.name}
          </span>
        </div>

        <p className="text-[10px] text-[#606079] italic mb-2 leading-tight">
          {t(skill.loreKey)}
        </p>

        <div className="skill-bar">
          <div
            className="skill-bar-fill"
            style={{
              width: visible ? `${skill.level}%` : "0%",
              background: `linear-gradient(90deg, ${skill.color}90, ${skill.color})`,
              transitionDelay: `${delay + 300}ms`,
            }}
          />
          <div className="skill-bar-notches" />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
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
          <span className="text-[#606079]">// </span>{t("inventory")}
        </h2>
        <p className="text-xs text-[#606079] mt-2 md:text-center">
          {t("inventorySub")}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-w-3xl mx-auto">
        {SKILLS.map((skill, i) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            visible={visible}
            delay={i * 60}
          />
        ))}
      </div>
    </section>
  );
}
