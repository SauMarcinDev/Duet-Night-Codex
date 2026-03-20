export const WEDGE_MOD_TYPE = {
	Sword: "Sword",
	Greatsword: "Greatsword",
	Polearm: "Polearm",
	DualBlades: "DualBlades",
	Katana: "Katana",
} as const;

export type WedgeModType = (typeof WEDGE_MOD_TYPE)[keyof typeof WEDGE_MOD_TYPE];

export const WEDGE_MOD_TYPE_LABEL_KEY: Record<WedgeModType, string> = {
	[WEDGE_MOD_TYPE.Sword]: "weaponTypes.sword",
	[WEDGE_MOD_TYPE.Greatsword]: "weaponTypes.claymore",
	[WEDGE_MOD_TYPE.Polearm]: "weaponTypes.polearm",
	[WEDGE_MOD_TYPE.DualBlades]: "weaponTypes.dualblade",
	[WEDGE_MOD_TYPE.Katana]: "weaponTypes.katana",
};
