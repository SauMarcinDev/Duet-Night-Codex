export type CodexNavLink = {
  href: string;
  label: string;
  labelKey: string;
  iconSrc: string;
  iconScale?: number;
  homeColor?: string;
  homeGlow?: string;
};

export const CODEX_NAV_LINKS: CodexNavLink[] = [
  {
    href: "/",
    label: "Home",
    labelKey: "ui.navigation.links.home",
    iconSrc: "/ui/home.svg",
    iconScale: 1.1,
  },
  {
    href: "/timeline",
    label: "Timeline",
    labelKey: "ui.navigation.links.timeline",
    iconSrc: "/ui/timeline.svg",
    homeColor: "from-[var(--accent-purple)] to-[var(--accent-blue)]",
    homeGlow: "rgba(184,85,224,0.3)",
  },
  {
    href: "/archive/characters",
    label: "Characters",
    labelKey: "ui.navigation.links.characters",
    iconSrc: "/ui/characters.svg",
    iconScale: 1.2,
    homeColor: "from-[var(--accent-gold)] to-[#ff9060]",
    homeGlow: "rgba(240,192,96,0.3)",
  },
  {
    href: "/archive/weapons",
    label: "Weapons",
    labelKey: "ui.navigation.links.weapons",
    iconSrc: "/ui/weapons.svg",
    iconScale: 1.2,
    homeColor: "from-[var(--accent-teal)] to-[var(--accent-blue)]",
    homeGlow: "rgba(64,212,192,0.3)",
  },
  {
    href: "/archive/geniemons",
    label: "Geniemon",
    labelKey: "ui.navigation.links.geniemons",
    iconSrc: "/ui/geniemons.svg",
    homeColor: "from-[#7fe38b] to-[var(--accent-teal)]",
    homeGlow: "rgba(98,224,152,0.28)",
  },
  {
    href: "/archive/wedges",
    label: "Wedges",
    labelKey: "ui.navigation.links.wedges",
    iconSrc: "/ui/wedges.svg",
    homeColor: "from-[#8a78ff] to-[var(--accent-purple)]",
    homeGlow: "rgba(148,112,255,0.3)",
  },
  {
    href: "/archive/items",
    label: "Items",
    labelKey: "ui.navigation.links.items",
    iconSrc: "/ui/items.svg",
    homeColor: "from-[#f1b45c] to-[#df7d56]",
    homeGlow: "rgba(241,180,92,0.28)",
  },
];

export const HOME_NAV_LINKS = CODEX_NAV_LINKS.filter((link) => link.href !== "/");
