import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Changeling's'
// Archives: 1660 Changeling: Anemo, 1661 Changeling: Electro
// Group: Changeling's
export const CHANGELING_WEDGES = createDemonWedgeGroup([
	// Archive: Changeling: Electro
	// MOD_DESC_6143
	{
		id: 56143,
		typeKey: 'MOD_Type_Name_Changeling01',
		name: '6143',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Changeling01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 15, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -30 },
			},
		],
		effect: {
			description: '6143.description',
			params: [{ values: { base: 300 } }, { values: { base: 6, incremental: 6 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8007_dungeon91133', kind: 'drop' }],
	},
	// Archive: Changeling: Anemo
	// MOD_DESC_6153
	{
		id: 56153,
		typeKey: 'MOD_Type_Name_Changeling01',
		name: '6153',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Changeling01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 15, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -30 },
			},
		],
		effect: {
			description: '6153.description',
			params: [{ values: { base: 300 } }, { values: { base: 2, incremental: 2 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8003_dungeon91145', kind: 'drop' }],
	},
	// Archive: Changeling: Electro
	// MOD_DESC_6141
	{
		id: 56141,
		typeKey: 'MOD_Type_Name_Changeling01',
		name: '6141',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Changeling01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 15, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -30 },
			},
		],
		effect: {
			description: '6141.description',
			params: [{ values: { base: 130 }, isPercentage: true }, { values: { base: 8, incremental: 8 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8006_dungeon91132', kind: 'drop' }],
	},
	// Archive: Changeling: Anemo
	// MOD_DESC_6151
	{
		id: 56151,
		typeKey: 'MOD_Type_Name_Changeling01',
		name: '6151',
		rarity: 5,
		trackType: 'Sustain',
		icon: 'T_Mod_Changeling01_Green',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 15, incremental: 1 },
		attributes: [
			{
				label: 'attributes.DamagedRate',
				isPercentage: true,
				values: { base: -30 },
			},
		],
		effect: {
			description: '6151.description',
			params: [{ values: { base: 130 }, isPercentage: true }, { values: { base: 8, incremental: 8 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.drop.reward8002_dungeon91144', kind: 'drop' }],
	},
]);
