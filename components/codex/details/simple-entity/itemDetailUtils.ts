export type ItemRarityAccent = {
  color: string;
  border: string;
  shadow: string;
  glow: string;
  panelBg: string;
  badgeBg: string;
  textGlow: string;
  sheen: string;
};

export function getItemRarityAccent(rarity: number): ItemRarityAccent {
  switch (rarity) {
    case 5:
      return {
        color: "#f6c85d",
        border: "rgba(246,200,93,0.48)",
        shadow: "rgba(246,200,93,0.28)",
        glow: "rgba(246,200,93,0.14)",
        panelBg: "rgba(246,200,93,0.08)",
        badgeBg: "rgba(246,200,93,0.16)",
        textGlow: "rgba(246,200,93,0.24)",
        sheen: "rgba(255,244,205,0.20)",
      };
    case 4:
      return {
        color: "#b68cff",
        border: "rgba(182,140,255,0.42)",
        shadow: "rgba(182,140,255,0.24)",
        glow: "rgba(182,140,255,0.11)",
        panelBg: "rgba(182,140,255,0.08)",
        badgeBg: "rgba(182,140,255,0.14)",
        textGlow: "rgba(182,140,255,0.22)",
        sheen: "rgba(226,210,255,0.14)",
      };
    case 3:
      return {
        color: "#79b4ff",
        border: "rgba(121,180,255,0.42)",
        shadow: "rgba(121,180,255,0.24)",
        glow: "rgba(121,180,255,0.12)",
        panelBg: "rgba(121,180,255,0.09)",
        badgeBg: "rgba(121,180,255,0.15)",
        textGlow: "rgba(121,180,255,0.24)",
        sheen: "rgba(214,231,255,0.14)",
      };
    case 2:
      return {
        color: "#57dcc8",
        border: "rgba(87,220,200,0.42)",
        shadow: "rgba(87,220,200,0.22)",
        glow: "rgba(87,220,200,0.11)",
        panelBg: "rgba(87,220,200,0.08)",
        badgeBg: "rgba(87,220,200,0.14)",
        textGlow: "rgba(87,220,200,0.22)",
        sheen: "rgba(198,246,238,0.12)",
      };
    default:
      return {
        color: "#d4d7de",
        border: "rgba(212,215,222,0.36)",
        shadow: "rgba(212,215,222,0.18)",
        glow: "rgba(212,215,222,0.10)",
        panelBg: "rgba(212,215,222,0.07)",
        badgeBg: "rgba(212,215,222,0.12)",
        textGlow: "rgba(212,215,222,0.20)",
        sheen: "rgba(245,247,250,0.10)",
      };
  }
}
