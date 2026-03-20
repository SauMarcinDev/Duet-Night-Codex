import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Arbiter's'
// Archives: 1350 Arbiter, 1630 Arbiter
// Group: Arbiter's
export const ARBITER_WEDGES = createDemonWedgeGroup([
	// Archive: Arbiter
	// MOD_DESC_1911
	{
		id: 41911,
		typeKey: 'MOD_Type_Name_Anubis01',
		name: '1911',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Anubis01_Purple',
		maxLevel: 5,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 19, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1911.description',
			params: [{ values: { base: 15 } }, { values: { base: 0.9, incremental: 0.9 }, isPercentage: true }, { values: { base: 15 } }],
		},
		source: [{ text: 'sources.entries.drop.reward6501_dungeon90180', kind: 'drop' }],
	},
	// Archive: Arbiter
	// MOD_DESC_1911
	{
		id: 51911,
		typeKey: 'MOD_Type_Name_Anubis01',
		name: '1911',
		rarity: 5,
		trackType: 'Specialisation',
		icon: 'T_Mod_Anubis01_Purple',
		maxLevel: 10,
		suitability: { type: 'Character', elements: ['Umbro'] },
		toleranceCost: { base: 17, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SkillIntensity',
				isPercentage: true,
				values: { base: 5, incremental: 5 },
			},
		],
		effect: {
			description: '1911.description',
			params: [{ values: { base: 15 } }, { values: { base: 0.9, incremental: 0.9 }, isPercentage: true }, { values: { base: 15 } }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.secretLetter.ui_name_walnut_151911', kind: 'secretLetter' }],
	},
]);
