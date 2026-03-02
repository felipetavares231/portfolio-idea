"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "pt";

const translations = {
  en: {
    scroll: "scroll",
    inventory: "inventory",
    inventorySub: "tools & technologies",
    projects: "projects",
    advancements: "advancements",
    advancementsSub: "milestones & achievements",
    advancementMade: "Advancement Made!",
    hoverToViewCode: "{ hover to view code }",
    footerBuilt: "built with next.js",
    footerDesigned: "designed in the end dimension",

    terminalWhoami: "tavares — speedrunner & developer",
    terminalAbout:
      "I break games for fun and build things that matter.\nCurrently slaying dragons and shipping code.",
    terminalScroll: "↓ scroll down to explore",
    terminalThankYou: "thank you for scrolling through my world.",
    terminalGG: "GG. see you in the next run.",

    dragonTimer: "Dragon Timer",
    dragonTimerDesc:
      "A precision speedrun timer with automatic split detection. Tracks your Ender Dragon kill time down to the millisecond.",
    strongholdFinder: "Stronghold Finder",
    strongholdFinderDesc:
      "Triangulation tool for locating strongholds using two ender eye throws. Calculates exact coordinates from throw angles.",
    seedAnalyzer: "Seed Analyzer",
    seedAnalyzerDesc:
      "Evaluates Minecraft seeds for speedrun viability. Scores based on spawn location, nether fortress proximity, and stronghold distance.",
    thisPortfolio: "This Portfolio",
    thisPortfolioDesc:
      "The website you're looking at right now. Terminal aesthetic meets the End dimension.",

    skillTypescript: "Main language. Typed everything.",
    skillJavascript: "Where it all started.",
    skillReact: "Go-to for building UIs.",
    skillReactNative: "Mobile apps, same codebase.",
    skillExpo: "Ship to iOS & Android fast.",
    skillNextjs: "Full-stack React framework.",
    skillNode: "Backend runtime of choice.",
    skillTailwind: "Styling without leaving the markup.",
    skillGit: "Version control everything.",
    skillPython: "Scripts, tools, and automation.",
    skillLinux: "Daily driver OS.",
    skillPostgres: "Relational data done right.",
    skillC: "Low-level when it matters.",
    skillAssembly: "As close to metal as it gets.",

    achDragonSlayer: "Dragon Slayer",
    achDragonSlayerDesc: "Best speedrun PB: sub 15 minutes",
    achOpenSource: "Open Source Miner",
    achOpenSourceDesc: "10+ public repositories on GitHub",
    achMasterBuilder: "Master Builder",
    achMasterBuilderDesc: "5+ full-stack projects shipped",
    achRedstone: "Redstone Engineer",
    achRedstoneDesc: "3+ years of development experience",
    achCartographer: "Cartographer",
    achCartographerDesc: "Contributed to mapping & speedrun tools",
    achPortalLinker: "Portal Linker",
    achPortalLinkerDesc: "Built apps used by 1k+ users",
  },
  pt: {
    scroll: "rolar",
    inventory: "inventário",
    inventorySub: "ferramentas & tecnologias",
    projects: "projetos",
    advancements: "progressos",
    advancementsSub: "conquistas & marcos",
    advancementMade: "Progresso Conquistado!",
    hoverToViewCode: "{ passe o mouse para ver o código }",
    footerBuilt: "feito com next.js",
    footerDesigned: "projetado na dimensão do End",

    terminalWhoami: "tavares — speedrunner & desenvolvedor",
    terminalAbout:
      "Eu quebro jogos por diversão e construo coisas que importam.\nAtualmente matando dragões e entregando código.",
    terminalScroll: "↓ role para baixo para explorar",
    terminalThankYou: "obrigado por rolar pelo meu mundo.",
    terminalGG: "GG. nos vemos na próxima run.",

    dragonTimer: "Dragon Timer",
    dragonTimerDesc:
      "Um timer de speedrun de precisão com detecção automática de splits. Rastreia o tempo de kill do Ender Dragon até o milissegundo.",
    strongholdFinder: "Stronghold Finder",
    strongholdFinderDesc:
      "Ferramenta de triangulação para localizar fortalezas usando dois arremessos de olho de ender. Calcula coordenadas exatas a partir dos ângulos.",
    seedAnalyzer: "Seed Analyzer",
    seedAnalyzerDesc:
      "Avalia seeds de Minecraft para viabilidade de speedrun. Pontua com base na localização de spawn, proximidade da fortaleza do nether e distância da fortaleza.",
    thisPortfolio: "Este Portfólio",
    thisPortfolioDesc:
      "O site que você está vendo agora. Estética de terminal encontra a dimensão do End.",

    skillTypescript: "Linguagem principal. Tipei tudo.",
    skillJavascript: "Onde tudo começou.",
    skillReact: "Escolha padrão para construir UIs.",
    skillReactNative: "Apps mobile, mesma codebase.",
    skillExpo: "Deploy pra iOS & Android rápido.",
    skillNextjs: "Framework React full-stack.",
    skillNode: "Runtime backend de escolha.",
    skillTailwind: "Estilização sem sair do markup.",
    skillGit: "Versionamento de tudo.",
    skillPython: "Scripts, ferramentas e automação.",
    skillLinux: "Sistema operacional do dia a dia.",
    skillPostgres: "Dados relacionais do jeito certo.",
    skillC: "Baixo nível quando necessário.",
    skillAssembly: "O mais perto do metal possível.",

    achDragonSlayer: "Matador de Dragão",
    achDragonSlayerDesc: "Melhor PB de speedrun: menos de 15 minutos",
    achOpenSource: "Minerador Open Source",
    achOpenSourceDesc: "10+ repositórios públicos no GitHub",
    achMasterBuilder: "Mestre Construtor",
    achMasterBuilderDesc: "5+ projetos full-stack entregues",
    achRedstone: "Engenheiro de Redstone",
    achRedstoneDesc: "3+ anos de experiência em desenvolvimento",
    achCartographer: "Cartógrafo",
    achCartographerDesc: "Contribuiu com ferramentas de mapeamento & speedrun",
    achPortalLinker: "Conector de Portais",
    achPortalLinkerDesc: "Construiu apps usados por 1k+ usuários",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

interface I18nContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType>({
  locale: "en",
  setLocale: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const t = (key: TranslationKey): string => {
    return translations[locale][key] ?? translations.en[key] ?? key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
