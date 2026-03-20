import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Ifrit's'
// Archives: 1330 Ifrit, 1610 Ifrit
// Group: Ifrit's
export const IFRIT_WEDGES = createDemonWedgeGroup([
	// Archive: Ifrit
	// MOD_DESC_1931
	{
		id: 41931,
		typeKey: 'MOD_Type_Name_Ifrit01',
		name: '1931',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Ifrit01',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1931.description',
			params: [{ values: { base: 15 } }, { values: { base: 0.16, incremental: 0.16 }, isPercentage: true }, { values: { base: 120 } }],
		},
		source: [{ text: 'sources.entries.drop.reward6504_dungeon90183', kind: 'drop' }],
	},
	// Archive: Ifrit
	// MOD_DESC_1931
	{
		id: 51931,
		typeKey: 'MOD_Type_Name_Ifrit01',
		name: '1931',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Ifrit01',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Pyro'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1931.description',
			params: [{ values: { base: 15 } }, { values: { base: 0.16, incremental: 0.16 }, isPercentage: true }, { values: { base: 120 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151931', kind: 'secretLetter' }],
	},
]);
