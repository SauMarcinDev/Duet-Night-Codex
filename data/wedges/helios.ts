import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Helios's'
// Archives: 1300 Helios, 1580 Helios
// Group: Helios's
export const HELIOS_WEDGES = createDemonWedgeGroup([
	// Archive: Helios
	// MOD_DESC_1962
	{
		id: 41962,
		typeKey: 'MOD_Type_Name_Yatagarasu01',
		name: '1962',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Yatagarasu01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1962.description',
			params: [{ values: { base: 8.1, incremental: 8.1 }, isPercentage: true }, { values: { base: 19.5, incremental: 19.5 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6508_dungeon90187', kind: 'drop' }],
	},
	// Archive: Helios
	// MOD_DESC_1961
	{
		id: 41961,
		typeKey: 'MOD_Type_Name_Yatagarasu01',
		name: '1961',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Yatagarasu01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1961.description',
			params: [{ values: { base: 5.45, incremental: 5.45 }, isPercentage: true }, { values: { base: 1.36, incremental: 1.36 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6509_dungeon90188', kind: 'drop' }],
	},
	// Archive: Helios
	// MOD_DESC_1962
	{
		id: 51962,
		typeKey: 'MOD_Type_Name_Yatagarasu01',
		name: '1962',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Yatagarasu01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1962.description',
			params: [{ values: { base: 8.1, incremental: 8.1 }, isPercentage: true }, { values: { base: 19.5, levelOverride: [19.5, 39, 58.5, 78, 97.5, 117, 136.5, 156, 175.5, 195, 215] }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151962', kind: 'secretLetter' }],
	},
	// Archive: Helios
	// MOD_DESC_1961
	{
		id: 51961,
		typeKey: 'MOD_Type_Name_Yatagarasu01',
		name: '1961',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Yatagarasu01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Lumino'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1961.description',
			params: [{ values: { base: 5.45, levelOverride: [5.45, 10.9, 16.35, 21.8, 27.25, 32.7, 38.15, 43.6, 49.05, 54.5, 60] }, isPercentage: true }, { values: { base: 1.36, levelOverride: [1.36, 2.72, 4.08, 5.44, 6.8, 8.16, 9.52, 10.88, 12.24, 13.6, 15] }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151961', kind: 'secretLetter' }],
	},
]);
