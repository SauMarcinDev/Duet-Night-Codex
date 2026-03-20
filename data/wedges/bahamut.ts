import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Bahamut's'
// Archives: 1340 Bahamut, 1620 Bahamut
// Group: Bahamut's
export const BAHAMUT_WEDGES = createDemonWedgeGroup([
	// Archive: Bahamut
	// MOD_DESC_1922
	{
		id: 41922,
		typeKey: 'MOD_Type_Name_Bahamut01',
		name: '1922',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Bahamut01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1922.description',
			params: [{ values: { base: 10 } }, { values: { base: 1.9, incremental: 1.9 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6503_dungeon90182', kind: 'drop' }],
	},
	// Archive: Bahamut
	// MOD_DESC_1921
	{
		id: 41921,
		typeKey: 'MOD_Type_Name_Bahamut01',
		name: '1921',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Bahamut01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1921.description',
			params: [{ values: { base: 4.5, incremental: 4.5 }, isPercentage: true }, { values: { base: 2.2, incremental: 2.2 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6502_dungeon90181', kind: 'drop' }],
	},
	// Archive: Bahamut
	// MOD_DESC_1922
	{
		id: 51922,
		typeKey: 'MOD_Type_Name_Bahamut01',
		name: '1922',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Bahamut01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1922.description',
			params: [{ values: { base: 10 } }, { values: { base: 1.9, incremental: 1.9 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151922', kind: 'secretLetter' }],
	},
	// Archive: Bahamut
	// MOD_DESC_1921
	{
		id: 51921,
		typeKey: 'MOD_Type_Name_Bahamut01',
		name: '1921',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Bahamut01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Hydro'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1921.description',
			params: [{ values: { base: 4.5, incremental: 4.5 }, isPercentage: true }, { values: { base: 2.2, incremental: 2.2 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151921', kind: 'secretLetter' }],
	},
]);
