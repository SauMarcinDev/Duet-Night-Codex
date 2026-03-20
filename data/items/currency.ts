import { Item } from '@/types';

export const CURRENCY: Item[] = [
	{
		id: 99,
		name: '99.name',
		rarity: 5,
		icon: 'T_Coin_Main_Lv1',
		description: '99.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
	},
	{
		id: 100,
		name: '100.name',
		rarity: 5,
		icon: 'T_Coin_Main_Lv2',
		description: '100.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
	},
	{
		id: 101,
		name: '101.name',
		rarity: 3,
		icon: 'T_Coin_Main_Lv3',
		description: '101.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.text_monster',
				kind: 'challenge',
			},
			{
				text: 'sources.entries.access.shop_rouge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.shop_abyss',
				kind: 'shop',
			},
		],
	},
	{
		id: 102,
		name: '102.name',
		rarity: 4,
		icon: 'T_Coin_Other_Mod',
		description: '102.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.shop_rouge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.shop_abyss',
				kind: 'shop',
			},
		],
	},
	{
		id: 203,
		name: '203.name',
		rarity: 1,
		icon: 'T_Rouge_Token_02',
		description: '203.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
	},
	{
		id: 210,
		name: '210.name',
		rarity: 3,
		icon: 'T_Coin_Other_Fishing',
		description: '210.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
		source: [
			{
				text: 'sources.entries.access.text_soldfish',
				kind: 'fishing',
			},
		],
	},
	{
		id: 214,
		name: '214.name',
		rarity: 4,
		icon: 'T_Resource_Abyss_Coin',
		description: '214.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
	},
	{
		id: 215,
		name: '215.name',
		rarity: 5,
		icon: 'T_Rouge_ShopToken',
		description: '215.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
		source: [
			{
				text: 'sources.entries.access.text_rouge',
				kind: 'event',
			},
		],
	},
	{
		id: 216,
		name: '216.name',
		rarity: 5,
		icon: 'T_Coin_WeeklyDungeon',
		description: '216.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
	},
	{
		id: 218,
		name: '218.name',
		rarity: 4,
		icon: 'T_Resource_Raid_Coin01',
		description: '218.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
		source: [
			{
				text: 'sources.entries.access.text_raid_reward',
				kind: 'challenge',
			},
		],
	},
	/* {
		id: 219,
		name: '219.name',
		rarity: 5,
		icon: 'T_Activity_Autochess_Coin01',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
	}, */
	/* {
		id: 220,
		name: '220.name',
		rarity: 4,
		icon: 'T_Resource_Raid_Coin01',
		description: '220.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'Coin',
		source: [
			{
				text: 'sources.entries.access.text_raid_reward',
				kind: 'challenge',
			},
		],
	}, */
	{
		id: 2015,
		name: '2015.name',
		rarity: 5,
		icon: 'T_Coin_Fame01',
		description: '2015.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'ReputationExp',
		source: [
			{
				text: 'sources.entries.access.text_reputationtask',
				kind: 'quest',
			},
		],
		effect: {
			kind: 'AddReputationExpItem',
			rawValue: 1,
			value: 1,
		},
	},
	{
		id: 2016,
		name: '2016.name',
		rarity: 5,
		icon: 'T_Coin_Fame02',
		description: '2016.description',
		category: 'Currency',
		type: 'Currency',
		subtype: 'ReputationExp',
		source: [
			{
				text: 'sources.entries.access.text_reputationtask',
				kind: 'quest',
			},
		],
		effect: {
			kind: 'AddReputationExpItem',
			rawValue: 1,
			value: 1,
		},
	}
];
