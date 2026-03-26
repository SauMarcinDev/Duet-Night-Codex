import { getAssetPath } from "@/lib/assets";

type ImageFormat = "avif" | "webp" | "png" | "jpg" | "jpeg" | "svg";

function sanitizeFormat(value: string): ImageFormat | null {
  const format = value.trim().toLowerCase();
  if (format === "avif" || format === "webp" || format === "png" || format === "jpg" || format === "jpeg" || format === "svg") {
    return format;
  }
  return null;
}

export function getImageFormats(): ImageFormat[] {
  const envValue = process.env.NEXT_PUBLIC_IMAGE_FORMATS?.trim();
  if (!envValue) return ["avif", "webp", "png"];
  const parsed = envValue
    .split(",")
    .map((item) => sanitizeFormat(item))
    .filter((item): item is ImageFormat => Boolean(item));
  return parsed.length > 0 ? parsed : ["avif", "webp", "png"];
}

function getCharacterDirectories(): string[] {
  const envValue = process.env.NEXT_PUBLIC_CHARACTER_DIRS?.trim();
  if (!envValue) return ["characters", "character"];

  const parsed = envValue
    .split(",")
    .map((item) => item.trim().replace(/^\/+|\/+$/g, ""))
    .filter(Boolean);

  return parsed.length > 0 ? parsed : ["characters", "character"];
}

export function stripExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex <= 0) return fileName;
  return fileName.slice(0, dotIndex);
}

function isSkillIcon(fileName: string): boolean {
  const baseName = stripExtension(fileName);
  return (
    baseName.startsWith("T_Skill_") ||
    baseName.includes("SkillIcon") ||
    baseName.includes("PassiveIcon") ||
    baseName.includes("BuffIcon") ||
    baseName.includes("ExtraPassiveIcon") ||
    baseName.includes("TeamBuffIcon")
  );
}

function isIconFileName(fileName: string): boolean {
  const baseName = stripExtension(fileName);
  return isSkillIcon(fileName) || baseName.startsWith("T_Icon_");
}

export function getCharacterImageFormats(fileName: string): ImageFormat[] {
  if (isIconFileName(fileName)) return ["svg"];
  return getImageFormats();
}

export function getCharacterImageBases(internalName: string, fileName: string): string[] {
  const baseName = stripExtension(fileName);
  const subDir = isSkillIcon(fileName) ? "skills/" : "";
  return getCharacterDirectories().map((dir) => getAssetPath(`/${dir}/${internalName}/${subDir}${baseName}`));
}

export function getCharacterVideoPaths(internalName: string, fileName: string): string[] {
  const normalized = fileName.replace(/^\/+/, "");
  return getCharacterDirectories().map((dir) => getAssetPath(`/${dir}/${internalName}/videos/${normalized}`));
}

type ItemImageHints = {
  category?: string;
  type?: string;
};

function getItemImageBases(fileName: string, hints?: ItemImageHints): string[] {
  const baseName = stripExtension(fileName);
  const candidateDirectories: string[] = [];
  const normalizedCategory = hints?.category?.trim().toLowerCase();
  const normalizedType = hints?.type?.trim().toLowerCase();

  if (
    normalizedCategory === "gesture"
  ) {
    candidateDirectories.push("actions");
  }

  if (baseName.startsWith("T_Resource_Gesture_")) {
    candidateDirectories.push("actions");
  }

  if (baseName.startsWith("T_Rouge_")) {
    candidateDirectories.push("rouge");
  }

  if (baseName.startsWith("T_CharPiece_")) {
    candidateDirectories.push("charpiece");
  }

  if (baseName.startsWith("T_Phantom_")) {
    candidateDirectories.push("phantom");
  }

  if (
    normalizedCategory === "fishing"
    || normalizedType === "fish"
    || normalizedType === "fishingitem"
    || baseName === "T_Coin_Other_Fishing"
    || baseName.startsWith("T_Fish_")
    || baseName.startsWith("T_FishingRod_")
    || baseName.startsWith("T_FishingLure_")
  ) {
    candidateDirectories.push("fish");
  }

  return [
    ...new Set(candidateDirectories.map((directory) => getAssetPath(`/items/${directory}/${baseName}`))),
    getAssetPath(`/items/${baseName}`),
  ];
}

export function getGenericEntityImageBases(
  folder: "weapons" | "wedges" | "geniemons" | "items",
  fileName: string,
  hints?: ItemImageHints
): string[] {
  const baseName = stripExtension(fileName);
  if (folder === "weapons" && baseName.startsWith("T_Head_")) {
    return [getAssetPath(`/${folder}/head/${baseName}`)];
  }
  if (folder === "items") {
    return getItemImageBases(fileName, hints);
  }
  return [getAssetPath(`/${folder}/${baseName}`)];
}

export function getGeniemonSkillImageBases(fileName: string): string[] {
  return [getAssetPath(`/geniemons/icon/${stripExtension(fileName)}`)];
}

