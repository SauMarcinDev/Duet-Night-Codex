import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Summanus's'
// Archives: 1320 Summanus, 1600 Summanus
// Group: Summanus's
export const SUMMANUS_WEDGES = createDemonWedgeGroup([
	// Archive: Summanus
	// MOD_DESC_1941
	{
		id: 41941,
		typeKey: 'MOD_Type_Name_Summanus01',
		name: '1941',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Summanus01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1941.description',
			params: [{ values: { base: 16 } }, { values: { base: 0.9, incremental: 0.9 }, isPercentage: true }, { values: { base: 8 } }],
		},
		source: [{ text: 'sources.entries.drop.reward6505_dungeon90184', kind: 'drop' }],
	},
	// Archive: Summanus
	// MOD_DESC_1941
	{
		id: 51941,
		typeKey: 'MOD_Type_Name_Summanus01',
		name: '1941',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Summanus01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Electro'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1941.description',
			params: [{ values: { base: 16 } }, { values: { base: 0.9, incremental: 0.9 }, isPercentage: true }, { values: { base: 8 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151941', kind: 'secretLetter' }],
	},
]);
