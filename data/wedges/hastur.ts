import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Hastur's'
// Archives: 1310 Hastur, 1590 Hastur
// Group: Hastur's
export const HASTUR_WEDGES = createDemonWedgeGroup([
	// Archive: Hastur
	// MOD_DESC_1952
	{
		id: 41952,
		typeKey: 'MOD_Type_Name_Hastur01',
		name: '1952',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Hastur01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1952.description',
			params: [{ values: { base: 10 } }, { values: { base: 0.9, incremental: 0.9 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6507_dungeon90186', kind: 'drop' }],
	},
	// Archive: Hastur
	// MOD_DESC_1951
	{
		id: 41951,
		typeKey: 'MOD_Type_Name_Hastur01',
		name: '1951',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Hastur01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1951.description',
			params: [{ values: { base: 6 } }, { values: { base: 14, incremental: 14 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6506_dungeon90185', kind: 'drop' }],
	},
	// Archive: Hastur
	// MOD_DESC_1952
	{
		id: 51952,
		typeKey: 'MOD_Type_Name_Hastur01',
		name: '1952',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Hastur01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillSustain',
				isPercentage: true,
				values: { base: 4, incremental: 4 },
			},
		],
		effect: {
			description: '1952.description',
			params: [{ values: { base: 10 } }, { values: { base: 0.9, incremental: 0.9 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151952', kind: 'secretLetter' }],
	},
	// Archive: Hastur
	// MOD_DESC_1951
	{
		id: 51951,
		typeKey: 'MOD_Type_Name_Hastur01',
		name: '1951',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Hastur01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Anemo'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1951.description',
			params: [{ values: { base: 6 } }, { values: { base: 14, incremental: 14 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151951', kind: 'secretLetter' }],
	},
]);
