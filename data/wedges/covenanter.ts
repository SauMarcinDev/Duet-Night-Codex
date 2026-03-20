import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Covenanter's'
// Archives: 1240 Covenanter: Anemo, 1250 Covenanter: Electro, 1270 Covenanter: Hydro, 1230 Covenanter: Lumino, 1260 Covenanter: Pyro, 1280 Covenanter: Umbro, 1520 Covenanter: Anemo, 1530 Covenanter: Electro, 1550 Covenanter: Hydro, 1510 Covenanter: Lumino, 1540 Covenanter: Pyro, 1560 Covenanter: Umbro
// Group: Covenanter's
export const COVENANTER_WEDGES = createDemonWedgeGroup([
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 41732,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1732',
		rarity: 4,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 13, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1732.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 41763,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1763',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 13, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1763.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 41723,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1723',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1723.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 41733,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1733',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1733.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 41712,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1712',
		rarity: 4,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.StrongValue',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1712.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 41742,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1742',
		rarity: 4,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.StrongValue',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1742.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 41721,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1721',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1721.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 41741,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1741',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1741.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 41752,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1752',
		rarity: 4,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.EnmityValue',
				isPercentage: true,
				values: { base: 0.66, levelOverride: [0.66, 1.32, 1.98, 2.64, 3.3, 4] },
			},
		],
		effect: {
			description: '1752.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 41762,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1762',
		rarity: 4,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.EnmityValue',
				isPercentage: true,
				values: { base: 0.66, levelOverride: [0.66, 1.32, 1.98, 2.64, 3.3, 4] },
			},
		],
		effect: {
			description: '1762.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 41713,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1713',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillRangeUp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1713.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 41722,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1722',
		rarity: 4,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillRangeUp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1722.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 41731,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1731',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1731.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 41751,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1751',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1751.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 41743,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1743',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 13, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1743.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 41753,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1753',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 13, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1753.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 41734,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1734',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillRangeUp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1734.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 41764,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1764',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 13, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1764.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 41711,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1711',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 16, incremental: 16 },
			},
		],
		effect: {
			description: '1711.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 41761,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1761',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 16, incremental: 16 },
			},
		],
		effect: {
			description: '1761.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 41744,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1744',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 13, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1744.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 41714,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1714',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1714.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 41754,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1754',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1754.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 41724,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1724',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1724.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.manual.lv65', kind: 'manual' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 51732,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1732',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1732.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151732', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 51763,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1763',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1763.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151763', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 51723,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1723',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1723.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151723', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 51733,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1733',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1733.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151733', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 51712,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1712',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 7, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.StrongValue',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1712.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151712', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 51742,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1742',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 7, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.StrongValue',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1742.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151742', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 51721,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1721',
		rarity: 5,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1721.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151721', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 51741,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1741',
		rarity: 5,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1741.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151741', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 51752,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1752',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 7, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.EnmityValue',
				isPercentage: true,
				values: { base: 0.66, levelOverride: [0.66, 1.32, 1.98, 2.64, 3.3, 4, 4.66, 5.32, 5.98, 6.64, 7.3] },
			},
		],
		effect: {
			description: '1752.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151752', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 51762,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1762',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 7, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.EnmityValue',
				isPercentage: true,
				values: { base: 0.66, levelOverride: [0.66, 1.32, 1.98, 2.64, 3.3, 4, 4.66, 5.32, 5.98, 6.64, 7.3] },
			},
		],
		effect: {
			description: '1762.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151762', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 51713,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1713',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillRangeUp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1713.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151713', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 51722,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1722',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillRangeUp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1722.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151722', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 51731,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1731',
		rarity: 5,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1731.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151731', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 51751,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1751',
		rarity: 5,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
		],
		effect: {
			description: '1751.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151751', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 51743,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1743',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1743.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151743', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 51753,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1753',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1753.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151753', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Pyro
	// MOD_DESC_1700
	{
		id: 51734,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1734',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Red',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillRangeUp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1734.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151734', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 51764,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1764',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxHp',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1764.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151764', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 51711,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1711',
		rarity: 5,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 16, incremental: 16 },
			},
		],
		effect: {
			description: '1711.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151711', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Lumino
	// MOD_DESC_1700
	{
		id: 51761,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1761',
		rarity: 5,
		trackType: 'Assault',
		icon: 'T_Mod_Mephisto01_Orange',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 16, incremental: 16 },
			},
		],
		effect: {
			description: '1761.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151761', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Electro
	// MOD_DESC_1700
	{
		id: 51744,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1744',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1744.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151744', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Umbro
	// MOD_DESC_1700
	{
		id: 51714,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1714',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Black',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DEF',
				isPercentage: true,
				values: { base: 8, incremental: 8 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		effect: {
			description: '1714.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151714', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Anemo
	// MOD_DESC_1700
	{
		id: 51754,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1754',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 3, incremental: 3 },
			},
		],
		effect: {
			description: '1754.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151754', kind: 'secretLetter' }],
	},
	// Archive: Covenanter: Hydro
	// MOD_DESC_1700
	{
		id: 51724,
		typeKey: 'MOD_Type_Name_Mephisto01',
		name: '1724',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Mephisto01_Blue',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1724.description',
			params: [{ values: { base: 5 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151724', kind: 'secretLetter' }],
	},
]);
