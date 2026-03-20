import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Siren's'
// Archives: 1080 Siren Ⅰ, 1370 Siren Ⅱ, 1680 Siren: Anemo, 1681 Siren: Electro
// Group: Siren's
export const SIREN_WEDGES = createDemonWedgeGroup([
	// Archive: Siren Ⅰ
	// MOD_DES_1001
	{
		id: 31301,
		typeKey: 'MOD_Type_Name_Siren01',
		name: '1301',
		rarity: 3,
		icon: 'T_Mod_Siren01',
		maxLevel: 5,
		suitability: { type: 'Character' },
		toleranceCost: { base: 11, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 2, incremental: 2 },
			},
		],
		source: [{ text: 'sources.entries.drop.reward4001_dungeon91107', kind: 'drop' }],
	},
	// Archive: Siren Ⅱ
	// MOD_DES_1001
	{
		id: 51301,
		typeKey: 'MOD_Type_Name_Siren01',
		name: '1301',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Siren01',
		maxLevel: 10,
		suitability: { type: 'Character' },
		toleranceCost: { base: 14, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 9, levelOverride: [9, 18, 27, 36, 45, 55, 64, 73, 82, 91, 100] },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 3, levelOverride: [3, 6, 9, 12, 15, 17, 20, 23, 26, 29, 32] },
			},
		],
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8001_dungeon91143', kind: 'drop' }],
	},
	// Archive: Siren: Electro
	// MOD_DESC_6143
	{
		id: 56144,
		typeKey: 'MOD_Type_Name_Siren01',
		name: '6144',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Siren01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 35, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 15, incremental: 15 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -50 },
			},
		],
		effect: {
			description: '6144.description',
			params: [{ values: { base: 300 } }, { values: { base: 6, incremental: 6 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8009_dungeon91135', kind: 'drop' }],
	},
	// Archive: Siren: Anemo
	// MOD_DESC_6153
	{
		id: 56154,
		typeKey: 'MOD_Type_Name_Siren01',
		name: '6154',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Siren01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 35, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 15, incremental: 15 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -50 },
			},
		],
		effect: {
			description: '6154.description',
			params: [{ values: { base: 300 } }, { values: { base: 2, incremental: 2 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8005_dungeon91147', kind: 'drop' }],
	},
	// Archive: Siren: Electro
	// MOD_DESC_6141
	{
		id: 56142,
		typeKey: 'MOD_Type_Name_Siren01',
		name: '6142',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Siren01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 35, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 15, incremental: 15 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -50 },
			},
		],
		effect: {
			description: '6142.description',
			params: [{ values: { base: 130 }, isPercentage: true }, { values: { base: 8, incremental: 8 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8008_dungeon91134', kind: 'drop' }],
	},
	// Archive: Siren: Anemo
	// MOD_DESC_6151
	{
		id: 56152,
		typeKey: 'MOD_Type_Name_Siren01',
		name: '6152',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Siren01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 35, incremental: 1 },
		attributes: [
			{
				label: 'attributes.MaxSp',
				isPercentage: true,
				values: { base: 15, incremental: 15 },
			},
			{
				label: 'attributes.SkillEfficiency',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -50 },
			},
		],
		effect: {
			description: '6152.description',
			params: [{ values: { base: 130 }, isPercentage: true }, { values: { base: 8, incremental: 8 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8004_dungeon91146', kind: 'drop' }],
	},
]);
