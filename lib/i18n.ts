export const LOCALE_CODES = ["cn", "de", "en", "es", "fr", "jp", "kr", "tc"] as const;
export type Locale = (typeof LOCALE_CODES)[number];
export const LOCALE_STORAGE_KEY = "dnacodex.locale";

export const LOCALES: Array<{ code: Locale; name: string; flag: string }> = [
  { code: "en", name: "English", flag: "US" },
  { code: "es", name: "Español", flag: "ES" },
  { code: "fr", name: "Français", flag: "FR" },
  { code: "de", name: "Deutsch", flag: "DE" },
  { code: "jp", name: "日本語", flag: "JP" },
  { code: "kr", name: "한국어", flag: "KR" },
  { code: "cn", name: "简体中文", flag: "CN" },
  { code: "tc", name: "繁體中文", flag: "TC" },
];

export const DEFAULT_LOCALE: Locale = "en";

export const INTL_LOCALE_MAP: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  jp: "ja-JP",
  kr: "ko-KR",
  cn: "zh-CN",
  tc: "zh-TW",
};

export function isLocale(value: string): value is Locale {
  return LOCALE_CODES.some((locale) => locale === value);
}

export function normalizeLocale(value: string | undefined | null): Locale {
  if (!value) return DEFAULT_LOCALE;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getIntlLocale(locale: Locale): string {
  return INTL_LOCALE_MAP[locale] || INTL_LOCALE_MAP[DEFAULT_LOCALE];
}

export function getLocaleParams(): Array<{ locale: Locale }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const [firstSegment] = pathname.replace(/^\/+/, "").split("/");
  return isLocale(firstSegment) ? firstSegment : null;
}

export function stripLocaleFromPath(pathname: string): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const locale = getLocaleFromPathname(cleanPath);
  if (!locale) return cleanPath;

  const nextPath = cleanPath.slice(locale.length + 1);
  return nextPath.startsWith("/") ? nextPath : nextPath ? `/${nextPath}` : "/";
}

export function localizePath(locale: Locale, path: string): string {
  const [pathnameAndSearch, hash = ""] = path.split("#");
  const [pathname, search = ""] = pathnameAndSearch.split("?");
  const normalizedPath = stripLocaleFromPath(pathname || "/");
  const localizedPath = normalizedPath === "/" ? `/${locale}` : `/${locale}${normalizedPath}`;

  return `${localizedPath}${search ? `?${search}` : ""}${hash ? `#${hash}` : ""}`;
}

export function getPreferredLocaleFromLanguages(languages: readonly string[]): Locale {
  for (const language of languages) {
    const normalized = language.toLowerCase();
    if (normalized.startsWith("es")) return "es";
    if (normalized.startsWith("fr")) return "fr";
    if (normalized.startsWith("de")) return "de";
    if (normalized.startsWith("ja")) return "jp";
    if (normalized.startsWith("ko")) return "kr";
    if (normalized === "zh-tw" || normalized === "zh-hk" || normalized === "zh-mo") return "tc";
    if (normalized.startsWith("zh")) return "cn";
    if (normalized.startsWith("en")) return "en";
  }

  return DEFAULT_LOCALE;
}

type Dictionary = Record<string, unknown>;
type DictionaryLoaders = Record<string, (id?: string | number) => Promise<Dictionary>>;

const createLoader = (locale: Locale) => async (charId?: string | number) => {
  const [common, attributes, sharedSkills, charData, weapons, ui] = await Promise.all([
    import(`@/data/locales/${locale}/shared/common.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/shared/attributes.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/shared/skills.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    charId
      ? import(`@/data/locales/${locale}/characters/${charId}.json`)
        .then((m) => (m.default || m) as Dictionary)
        .catch(() => ({}))
      : Promise.resolve({} as Dictionary),
    import(`@/data/locales/${locale}/weapons.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/ui.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
  ]);

  const sharedSkillsObj = sharedSkills as Record<string, unknown>;
  const charDataObj = charData as Record<string, unknown>;
  const attributesObj = attributes as Record<string, unknown>;
  const commonObj = common as Record<string, unknown>;
  const uiObj = ui as Record<string, unknown>;

  const sharedSkillAttributes =
    (sharedSkillsObj.attributes as Record<string, unknown> | undefined) || {};
  const baseAttributes = { ...sharedSkillAttributes, ...attributesObj };

  const mergedSkills: Record<string, unknown> = {
    ...sharedSkillsObj,
    ...((charDataObj.skills as Record<string, unknown> | undefined) || {}),
  };
  delete mergedSkills.attributes;

	  return {
	    ...commonObj,
	    ...baseAttributes,
	    attributes: baseAttributes,
	    ...charDataObj,
	    skills: mergedSkills,
      ui: uiObj,
	    weapon: weapons as Record<string, unknown>,
		};
};

const createWedgeLoader = (locale: Locale) => async () => {
  const [common, attributes, sources, wedges, ui] = await Promise.all([
    import(`@/data/locales/${locale}/shared/common.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/shared/attributes.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/shared/sources.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/wedge.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/ui.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
  ]);

  const commonObj = common as Record<string, unknown>;
  const attributesObj = attributes as Record<string, unknown>;
  const sourcesObj = sources as Record<string, unknown>;
  const wedgeObj = wedges as Record<string, unknown>;
  const uiObj = ui as Record<string, unknown>;

  return {
    ...commonObj,
    ...sourcesObj,
    ...attributesObj,
    attributes: attributesObj,
    ...wedgeObj,
    ui: uiObj,
    wedge: wedgeObj,
  };
};

const createItemLoader = (locale: Locale) => async () => {
  const [common, sources, items, ui] = await Promise.all([
    import(`@/data/locales/${locale}/shared/common.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/shared/sources.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/items.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
    import(`@/data/locales/${locale}/ui.json`)
      .then((m) => m.default as Dictionary)
      .catch(() => ({})),
  ]);

  return {
    ...(common as Record<string, unknown>),
    ...(sources as Record<string, unknown>),
    ...(items as Record<string, unknown>),
    ui: ui as Record<string, unknown>,
  };
};

export async function getCharacterLocaleEntry(
  locale: Locale,
  charId: string | number
): Promise<Dictionary> {
  return import(`@/data/locales/${locale}/characters/${charId}.json`)
    .then((module) => (module.default || module) as Dictionary)
    .catch(() => ({}));
}

const dictionaries = LOCALE_CODES.reduce<Record<Locale, DictionaryLoaders>>(
  (acc, locale) => {
		acc[locale] = {
			characters: createLoader(locale),
			wedges: createWedgeLoader(locale),
      pets: async () => {
        const [common, pets, ui] = await Promise.all([
          import(`@/data/locales/${locale}/shared/common.json`)
            .then((module) => module.default as Dictionary)
            .catch(() => ({})),
          import(`@/data/locales/${locale}/pets.json`)
            .then((module) => module.default as Dictionary)
            .catch(() => ({})),
          import(`@/data/locales/${locale}/ui.json`)
            .then((module) => module.default as Dictionary)
            .catch(() => ({})),
        ]);

        return {
          ...(common as Record<string, unknown>),
          ...(pets as Record<string, unknown>),
          ui: ui as Record<string, unknown>,
        };
      },
      items: createItemLoader(locale),
      ui: () =>
        import(`@/data/locales/${locale}/ui.json`)
          .then((module) => module.default as Dictionary)
          .catch(() => ({})),
    };
    return acc;
  },
  {} as Record<Locale, DictionaryLoaders>
);

export async function getDictionary(
  locale: Locale,
  namespace: string,
  id?: string | number
) {
  const localeDicts = dictionaries[locale] || dictionaries[DEFAULT_LOCALE];
  const loader = localeDicts[namespace];

  if (!loader) {
    console.warn(`Translation namespace "${namespace}" not found.`);
    return {};
  }

  return loader(id);
}

export function getNestedTranslation(
  dict: Dictionary,
  key: string,
  fallback?: string | null
): string | null {
  if (!key) return null;
  const keys = key.split(".");
  let current: unknown = dict;

  for (const k of keys) {
    if (current && typeof current === "object" && k in current) {
      current = (current as Record<string, unknown>)[k];
    } else {
      return fallback !== undefined ? fallback : null;
    }
  }

  if (typeof current === "string") return current;

  if (
    current &&
    typeof current === "object" &&
    "name" in current &&
    typeof (current as Record<string, unknown>).name === "string"
  ) {
    return (current as Record<string, string>).name;
  }

  return fallback !== undefined ? fallback : null;
}

export function createTranslator(dict: Dictionary) {
  return function t(
    key: string,
    params?: Record<string, string | number>
  ): string | null {
    let translatedText = getNestedTranslation(dict, key);
    if (!translatedText) return null;

    if (params) {
      Object.keys(params).forEach((paramKey) => {
        const regex = new RegExp(`\\{${paramKey}\\}`, "g");
        translatedText = translatedText?.replace(regex, String(params[paramKey])) ?? null;
      });
    }

    return translatedText;
  };
}
