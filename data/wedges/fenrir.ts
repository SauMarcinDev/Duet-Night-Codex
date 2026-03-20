import { createDemonWedgeGroup } from '@/data/wedges/_helpers';

// Auto-generated draft from wedge_snippets for group 'Fenrir's'
// Archives: 2030 Fenrir Ⅰ, 2031 Fenrir Ⅱ, 2050 Fenrir Ⅲ, 2060 Fenrir Ⅳ, 2070 Fenrir Ⅴ, 2080 Fenrir Ⅵ, 2090 Fenrir Ⅶ, 2100 Fenrir Ⅷ, 2110 Fenrir Ⅸ, 2120 Fenrir Ⅹ, 2150 Fenrir: Dual Blades, 2140 Fenrir: Greatsword, 2160 Fenrir: Katana, 2130 Fenrir: Polearm, 2161 Fenrir: Sword, 2220 Fenrir: Dual Blades, 2210 Fenrir: Greatsword, 2200 Fenrir: Polearm
// Group: Fenrir's
export const FENRIR_WEDGES = createDemonWedgeGroup([
	// Archive: Fenrir Ⅰ
	// MOD_DES_1001
	{
		id: 32201,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2201',
		rarity: 3,
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 5, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ComboHoldTime',
				isPercentage: false,
				values: { base: 1, incremental: 1 },
			},
		],
		source: [{ text: 'sources.entries.manual.lv30', kind: 'manual' }],
	},
	// Archive: Fenrir Ⅰ
	// MOD_ATTR_ExtraComboProb
	{
		id: 32202,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2202',
		rarity: 3,
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 7, incremental: 1 },
		attributes: [
			{
				label: 'ExtraComboProb',
				isPercentage: false,
				values: { base: 0.17, levelOverride: [0.17, 0.33, 0.5, 0.67, 0.84, 1] },
			},
		],
		effect: {
			description: '2202.description',
		},
		source: [{ text: 'sources.entries.manual.lv30', kind: 'manual' }],
	},
	// Archive: Fenrir Ⅱ
	// MOD_DESC_2302
	{
		id: 32302,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2302',
		rarity: 3,
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 5, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2302.description',
			params: [{ values: { base: 2, levelOverride: [2, 4, 6, 8, 10, 16] }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward4004_dungeon91110', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅱ
	// MOD_DESC_2301
	{
		id: 32301,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2301',
		rarity: 3,
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 8, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2301.description',
			params: [{ values: { base: 3, levelOverride: [3, 7, 10, 13, 17, 20] }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward4002_dungeon91108', kind: 'drop' }, { text: 'sources.entries.drop.reward4001_dungeon91107', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅷ
	// MOD_DESC_2421
	{
		id: 42421,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2421',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2421.description',
			params: [{ values: { base: 16, levelOverride: [16, 33, 49, 65, 82, 100] }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward6004_dungeon91121', kind: 'drop' }],
	},
	// Archive: Fenrir: Dual Blades
	// MOD_DESC_104002
	{
		id: 104002,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '104002',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'DualBlades' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkSpeedUp',
				isPercentage: true,
				values: { base: 20 },
			},
		],
		effect: {
			description: '104002.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅷ
	// MOD_DES_1001
	{
		id: 42403,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2403',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.SlideAttackRate',
				isPercentage: true,
				values: { base: 3, levelOverride: [3, 7, 10, 13, 17, 20] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward6004_dungeon91121', kind: 'drop' }, { text: 'sources.entries.drop.reward5505_dungeon91116', kind: 'drop' }, { text: 'sources.entries.drop.reward5502_dungeon91113', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅳ
	// MOD_DESC_2311
	{
		id: 42311,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2311',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 15, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2311.description',
			params: [{ values: { base: 10 } }, { values: { base: 5, incremental: 5 }, isPercentage: true }, { values: { base: 2 } }],
		},
		source: [{ text: 'sources.entries.drop.reward5004_dungeon90166', kind: 'drop' }],
	},
	// Archive: Fenrir: Polearm
	// MOD_DESC_102003
	{
		id: 102003,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '102003',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Polearm' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkRangeUp',
				isPercentage: false,
				values: { base: 0.8 },
			},
		],
		effect: {
			description: '102003.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅲ
	// MOD_DES_1001
	{
		id: 42203,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2203',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 14, incremental: 1 },
		attributes: [
			{
				label: 'attributes.ComboHoldTime',
				isPercentage: false,
				values: { base: 1, incremental: 1 },
			},
			{
				label: 'attributes.TriggerProb',
				isPercentage: true,
				values: { base: 13, incremental: 13 },
			},
		],
		source: [{ text: 'sources.entries.drop.reward5001_dungeon90163', kind: 'drop' }],
	},
	// Archive: Fenrir: Katana
	// MOD_DESC_106001
	{
		id: 106001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '106001',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Katana' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkRangeUp',
				isPercentage: false,
				values: { base: 0.8 },
			},
		],
		effect: {
			description: '106001.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅹ
	// MOD_DESC_2503
	{
		id: 42503,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2503',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
			{
				label: 'JhRate',
				isPercentage: false,
				values: { base: 0.07, levelOverride: [0.07, 0.13, 0.2, 0.27, 0.34, 0.4] },
			},
		],
		effect: {
			description: '2503.description',
		},
		source: [{ text: 'sources.entries.drop.reward6506_dungeon90185', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅶ
	// MOD_DES_1001
	{
		id: 42401,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2401',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.FallAttackRate',
				isPercentage: true,
				values: { base: 3, levelOverride: [3, 7, 10, 13, 17, 20] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward5504_dungeon91115', kind: 'drop' }, { text: 'sources.entries.drop.reward5501_dungeon91112', kind: 'drop' }],
	},
	// Archive: Fenrir: Greatsword
	// MOD_DESC_103001
	{
		id: 103001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '103001',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Greatsword' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkSpeedUp',
				isPercentage: true,
				values: { base: 20 },
			},
		],
		effect: {
			description: '103001.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅳ
	// MOD_DESC_2312
	{
		id: 42312,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2312',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 10, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2312.description',
			params: [{ values: { base: 10 } }, { values: { base: 3, levelOverride: [3, 7, 10, 13, 17, 20] }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.drop.reward5001_dungeon90163', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅹ
	// MOD_DESC_2501
	{
		id: 42501,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2501',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
			{
				label: 'GrRate',
				isPercentage: false,
				values: { base: 0.07, levelOverride: [0.07, 0.13, 0.2, 0.27, 0.34, 0.4] },
			},
		],
		effect: {
			description: '2501.description',
		},
		source: [{ text: 'sources.entries.drop.reward6504_dungeon90183', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅷ
	// MOD_DES_1001
	{
		id: 42413,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2413',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.AttackSpeed_SlideAttack',
				isPercentage: true,
				values: { base: 8, levelOverride: [8, 17, 25, 33, 42, 50] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward6008_dungeon91125', kind: 'drop' }, { text: 'sources.entries.drop.reward6003_dungeon91120', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅹ
	// MOD_DESC_2504
	{
		id: 42504,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2504',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
			{
				label: 'SqRate',
				isPercentage: false,
				values: { base: 0.07, levelOverride: [0.07, 0.13, 0.2, 0.27, 0.34, 0.4] },
			},
		],
		effect: {
			description: '2504.description',
		},
		source: [{ text: 'sources.entries.drop.reward6005_dungeon91122', kind: 'drop' }],
	},
	// Archive: Fenrir: Dual Blades
	// MOD_DESC_104001
	{
		id: 104001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '104001',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'DualBlades' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkSpeedUp',
				isPercentage: true,
				values: { base: 20 },
			},
		],
		effect: {
			description: '104001.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅹ
	// MOD_DESC_2502
	{
		id: 42502,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2502',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
			{
				label: 'JtRate',
				isPercentage: false,
				values: { base: 0.07, levelOverride: [0.07, 0.13, 0.2, 0.27, 0.34, 0.4] },
			},
		],
		effect: {
			description: '2502.description',
		},
		source: [{ text: 'sources.entries.drop.reward6505_dungeon90184', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅴ
	// MOD_DESC_2322
	{
		id: 42322,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2322',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 6, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2322.description',
			params: [{ values: { base: 10 } }, { values: { base: 0.1, incremental: 0.1 } }, { values: { base: 2 } }],
		},
		source: [{ text: 'sources.entries.drop.reward5002_dungeon90164', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅵ
	// MOD_DES_1001
	{
		id: 42511,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2511',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
			{
				label: 'attributes.TriggerHpRate',
				isPercentage: true,
				values: { base: 14, levelOverride: [14, 26, 40, 54, 68, 80] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward6010_dungeon91127', kind: 'drop' }, { text: 'sources.entries.drop.reward6006_dungeon91123', kind: 'drop' }],
	},
	// Archive: Fenrir: Polearm
	// MOD_DESC_102004
	{
		id: 102004,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '102004',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Polearm' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.CriUp',
				isPercentage: true,
				values: { base: 40 },
			},
		],
		effect: {
			description: '102004.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir: Polearm
	// MOD_DESC_102001
	{
		id: 102001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '102001',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Polearm' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.CrdUp',
				isPercentage: true,
				values: { base: 50 },
			},
		],
		effect: {
			description: '102001.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir: Dual Blades
	// MOD_DESC_104003
	{
		id: 104003,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '104003',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'DualBlades' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.CrdUp',
				isPercentage: true,
				values: { base: 50 },
			},
		],
		effect: {
			description: '104003.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir: Greatsword
	// MOD_DESC_103002
	{
		id: 103002,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '103002',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Greatsword' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.ATK',
				isPercentage: true,
				values: { base: 50 },
			},
		],
		effect: {
			description: '103002.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅵ
	// MOD_DES_1001
	{
		id: 42512,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2512',
		rarity: 4,
		trackType: 'Assault',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
			{
				label: 'attributes.TriggerEsRate',
				isPercentage: true,
				values: { base: 14, levelOverride: [14, 26, 40, 54, 68, 80] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward5503_dungeon91114', kind: 'drop' }],
	},
	// Archive: Fenrir: Polearm
	// MOD_DESC_102002
	{
		id: 102002,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '102002',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Polearm' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.CriUp',
				isPercentage: true,
				values: { base: 40 },
			},
		],
		effect: {
			description: '102002.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir: Sword
	// MOD_DESC_101002
	{
		id: 101002,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '101002',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Sword' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.CriUp',
				isPercentage: true,
				values: { base: 40 },
			},
		],
		effect: {
			description: '101002.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅶ
	// MOD_DES_1001
	{
		id: 42411,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2411',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.AttackSpeed_FallAttack',
				isPercentage: true,
				values: { base: 8, levelOverride: [8, 17, 25, 33, 42, 50] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward6007_dungeon91124', kind: 'drop' }, { text: 'sources.entries.drop.reward6001_dungeon91118', kind: 'drop' }, { text: 'sources.entries.drop.reward5506_dungeon91117', kind: 'drop' }],
	},
	// Archive: Fenrir Ⅸ
	// MOD_DES_1001
	{
		id: 42412,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2412',
		rarity: 4,
		trackType: 'Specialisation',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 12, incremental: 1 },
		attributes: [
			{
				label: 'attributes.AttackSpeed_HeavyAttack',
				isPercentage: true,
				values: { base: 8, levelOverride: [8, 17, 25, 33, 42, 50] },
			},
		],
		source: [{ text: 'sources.entries.drop.reward6009_dungeon91126', kind: 'drop' }, { text: 'sources.entries.drop.reward6002_dungeon91119', kind: 'drop' }],
	},
	// Archive: Fenrir: Sword
	// MOD_DESC_101003
	{
		id: 101003,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '101003',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Sword' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.TriggerProb',
				isPercentage: true,
				values: { base: 60 },
			},
		],
		effect: {
			description: '101003.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir Ⅴ
	// MOD_DESC_2321
	{
		id: 42321,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '2321',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee' },
		toleranceCost: { base: 9, incremental: 1 },
		attributes: [
		],
		effect: {
			description: '2321.description',
			params: [{ values: { base: 10 } }, { values: { base: 1.65, levelOverride: [1.65, 3.3, 4.95, 6.6, 8.25, 10] }, isPercentage: true }, { values: { base: 10 } }],
		},
		source: [{ text: 'sources.entries.drop.reward5003_dungeon90165', kind: 'drop' }],
	},
	// Archive: Fenrir: Sword
	// MOD_DESC_101001
	{
		id: 101001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '101001',
		rarity: 4,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 5,
		suitability: { type: 'Melee', modType: 'Sword' },
		toleranceCost: { base: 30, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkSpeedUp',
				isPercentage: true,
				values: { base: 20 },
			},
		],
		effect: {
			description: '101001.description',
		},
		source: [{ text: 'sources.entries.unknown.todo', kind: 'unknown' }],
	},
	// Archive: Fenrir: Polearm
	// MOD_DESC_202003
	{
		id: 202003,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '202003',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 10,
		suitability: { type: 'Melee', modType: 'Polearm' },
		toleranceCost: { base: 35, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkRangeUp',
				isPercentage: false,
				values: { base: 1.2 },
			},
		],
		effect: {
			description: '202003.description',
			params: [{ values: { base: 100, incremental: 10 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.shop.rouge_exchangeshop', kind: 'shop' }],
	},
	// Archive: Fenrir: Greatsword
	// MOD_DESC_203001
	{
		id: 203001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '203001',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 10,
		suitability: { type: 'Melee', modType: 'Greatsword' },
		toleranceCost: { base: 35, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkSpeedUp',
				isPercentage: true,
				values: { base: 20 },
			},
		],
		effect: {
			description: '203001.description',
			params: [{ values: { base: 100, incremental: 10 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.shop.rouge_exchangeshop', kind: 'shop' }],
	},
	// Archive: Fenrir: Dual Blades
	// MOD_DESC_204001
	{
		id: 204001,
		typeKey: 'MOD_Type_Name_Fenrir01',
		name: '204001',
		rarity: 5,
		trackType: 'Ability',
		icon: 'T_Mod_Fenrir01',
		maxLevel: 10,
		suitability: { type: 'Melee', modType: 'DualBlades' },
		toleranceCost: { base: 35, incremental: -1 },
		attributes: [
			{
				label: 'attributes.AtkSpeedUp',
				isPercentage: true,
				values: { base: 20 },
			},
		],
		effect: {
			description: '204001.description',
			params: [{ values: { base: 100, incremental: 10 }, isPercentage: true }],
		},
		source: [{ text: 'sources.entries.forge', kind: 'forge' }],
		blueprintSources: [{ text: 'sources.entries.shop.rouge_exchangeshop', kind: 'shop' }],
	},
]);
