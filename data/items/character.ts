import { Item } from '@/types';

export const CHARACTER: Item[] = [
	{
		id: 201,
		name: '201.name',
		rarity: 5,
		icon: 'T_Resource_PolarityStyle',
		description: '201.description',
		category: 'Material',
		type: 'Character',
		subtype: 'Polarization',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
		effect: {
			kind: 'Polarization',
		},
	},
	{
		id: 2011,
		name: '2011.name',
		rarity: 2,
		icon: 'T_Resource_Char_Exp02',
		description: '2011.description',
		category: 'Consumable',
		type: 'Character',
		subtype: 'CharExp',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
		],
		effect: {
			kind: 'AddCharExpItem',
			rawValue: 500,
			value: 500,
		},
	},
	{
		id: 2012,
		name: '2012.name',
		rarity: 3,
		icon: 'T_Resource_Char_Exp03',
		description: '2012.description',
		category: 'Consumable',
		type: 'Character',
		subtype: 'CharExp',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
		],
		effect: {
			kind: 'AddCharExpItem',
			rawValue: 2000,
			value: 2000,
		},
	},
	{
		id: 2013,
		name: '2013.name',
		rarity: 4,
		icon: 'T_Resource_Char_Exp04',
		description: '2013.description',
		category: 'Consumable',
		type: 'Character',
		subtype: 'CharExp',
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
		effect: {
			kind: 'AddCharExpItem',
			rawValue: 8000,
			value: 8000,
		},
	},
	{
		id: 2014,
		name: '2014.name',
		rarity: 5,
		icon: 'T_Resource_Char_Exp05',
		description: '2014.description',
		category: 'Consumable',
		type: 'Character',
		subtype: 'CharExp',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
		],
		effect: {
			kind: 'AddCharExpItem',
			rawValue: 20000,
			value: 20000,
		},
	},
	{
		id: 10001,
		name: '10001.name',
		rarity: 2,
		icon: 'T_BreakRes_Wind02',
		description: '10001.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10002,
		name: '10002.name',
		rarity: 3,
		icon: 'T_BreakRes_Wind03',
		description: '10002.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10003,
		name: '10003.name',
		rarity: 4,
		icon: 'T_BreakRes_Wind04',
		description: '10003.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10004,
		name: '10004.name',
		rarity: 5,
		icon: 'T_BreakRes_Wind05',
		description: '10004.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10005,
		name: '10005.name',
		rarity: 2,
		icon: 'T_BreakRes_Fire02',
		description: '10005.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10006,
		name: '10006.name',
		rarity: 3,
		icon: 'T_BreakRes_Fire03',
		description: '10006.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10007,
		name: '10007.name',
		rarity: 4,
		icon: 'T_BreakRes_Fire04',
		description: '10007.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10008,
		name: '10008.name',
		rarity: 5,
		icon: 'T_BreakRes_Fire05',
		description: '10008.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10009,
		name: '10009.name',
		rarity: 2,
		icon: 'T_BreakRes_Water02',
		description: '10009.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10010,
		name: '10010.name',
		rarity: 3,
		icon: 'T_BreakRes_Water03',
		description: '10010.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10011,
		name: '10011.name',
		rarity: 4,
		icon: 'T_BreakRes_Water04',
		description: '10011.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10012,
		name: '10012.name',
		rarity: 5,
		icon: 'T_BreakRes_Water05',
		description: '10012.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10013,
		name: '10013.name',
		rarity: 2,
		icon: 'T_BreakRes_Thunder02',
		description: '10013.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10014,
		name: '10014.name',
		rarity: 3,
		icon: 'T_BreakRes_Thunder03',
		description: '10014.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10015,
		name: '10015.name',
		rarity: 4,
		icon: 'T_BreakRes_Thunder04',
		description: '10015.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10016,
		name: '10016.name',
		rarity: 5,
		icon: 'T_BreakRes_Thunder05',
		description: '10016.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10017,
		name: '10017.name',
		rarity: 2,
		icon: 'T_BreakRes_Light02',
		description: '10017.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10018,
		name: '10018.name',
		rarity: 3,
		icon: 'T_BreakRes_Light03',
		description: '10018.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10019,
		name: '10019.name',
		rarity: 4,
		icon: 'T_BreakRes_Light04',
		description: '10019.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10020,
		name: '10020.name',
		rarity: 5,
		icon: 'T_BreakRes_Light05',
		description: '10020.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10021,
		name: '10021.name',
		rarity: 2,
		icon: 'T_BreakRes_Dark02',
		description: '10021.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10022,
		name: '10022.name',
		rarity: 3,
		icon: 'T_BreakRes_Dark03',
		description: '10022.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10023,
		name: '10023.name',
		rarity: 4,
		icon: 'T_BreakRes_Dark04',
		description: '10023.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
			{
				text: 'sources.entries.access.impressionshop',
				kind: 'shop',
			},
		],
	},
	{
		id: 10024,
		name: '10024.name',
		rarity: 5,
		icon: 'T_BreakRes_Dark05',
		description: '10024.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10100,
		name: '10100.name',
		rarity: 5,
		icon: 'T_BreakRes_Golden',
		description: '10100.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.dungeon',
				kind: 'dungeon',
			},
			{
				text: 'sources.entries.access.shop_main',
				kind: 'shop',
			},
		],
	},
	{
		id: 10101,
		name: '10101.name',
		rarity: 4,
		icon: 'T_Skill01',
		description: '10101.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.hardboss',
				kind: 'dungeon',
			},
		],
	},
	{
		id: 10102,
		name: '10102.name',
		rarity: 4,
		icon: 'T_Skill02',
		description: '10102.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.hardboss',
				kind: 'dungeon',
			},
		],
	},
	{
		id: 10103,
		name: '10103.name',
		rarity: 4,
		icon: 'T_Skill03',
		description: '10103.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.hardboss',
				kind: 'dungeon',
			},
		],
	},
	{
		id: 10104,
		name: '10104.name',
		rarity: 4,
		icon: 'T_Skill04',
		description: '10104.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
		source: [
			{
				text: 'sources.entries.access.hardboss',
				kind: 'dungeon',
			},
		],
	},
	{
		id: 10200,
		name: '10200.name',
		rarity: 2,
		icon: 'T_BreakRes_Zhanshi01',
		description: '10200.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
		],
	},
	{
		id: 10201,
		name: '10201.name',
		rarity: 3,
		icon: 'T_BreakRes_Zhanshi02',
		description: '10201.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10202,
		name: '10202.name',
		rarity: 4,
		icon: 'T_BreakRes_Zhanshi03',
		description: '10202.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10203,
		name: '10203.name',
		rarity: 2,
		icon: 'T_BreakRes_Fashi01',
		description: '10203.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
		],
	},
	{
		id: 10204,
		name: '10204.name',
		rarity: 3,
		icon: 'T_BreakRes_Fashi02',
		description: '10204.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10205,
		name: '10205.name',
		rarity: 4,
		icon: 'T_BreakRes_Fashi03',
		description: '10205.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10206,
		name: '10206.name',
		rarity: 2,
		icon: 'T_BreakRes_Fuzhu01',
		description: '10206.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
		],
	},
	{
		id: 10207,
		name: '10207.name',
		rarity: 3,
		icon: 'T_BreakRes_Fuzhu02',
		description: '10207.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10208,
		name: '10208.name',
		rarity: 4,
		icon: 'T_BreakRes_Fuzhu03',
		description: '10208.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10209,
		name: '10209.name',
		rarity: 2,
		icon: 'T_BreakRes_Sheshou01',
		description: '10209.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
		],
	},
	{
		id: 10210,
		name: '10210.name',
		rarity: 3,
		icon: 'T_BreakRes_Sheshou02',
		description: '10210.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	},
	{
		id: 10211,
		name: '10211.name',
		rarity: 4,
		icon: 'T_BreakRes_Sheshou03',
		description: '10211.description',
		category: 'Material',
		type: 'Character',
		subtype: 'EducationCharacter',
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
				text: 'sources.entries.access.shop_explorebadge',
				kind: 'shop',
			},
			{
				text: 'sources.entries.access.forging',
				kind: 'forge',
			},
		],
	}
];
