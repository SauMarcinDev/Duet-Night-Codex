import { Item } from '@/types';

export const WEAPON: Item[] = [
	{
		id: 202,
		name: '202.name',
		rarity: 5,
		icon: 'T_Resource_PolarityAura',
		description: '202.description',
		category: 'Weapon',
		type: 'WeaponPolarization',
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
		id: 1006,
		name: '1006.name',
		rarity: 5,
		icon: 'T_Resource_GeneralWeaponCard',
		description: '1006.description',
		category: 'Weapon',
		type: 'WeaponRecast',
		effect: {
			kind: 'WeaponCardLevelUp',
		},
	},
	{
		id: 2007,
		name: '2007.name',
		rarity: 2,
		icon: 'T_Resource_Weapon_Exp02',
		description: '2007.description',
		category: 'Weapon',
		type: 'WeaponExp',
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
			kind: 'AddWeaponExpItem',
			rawValue: 500,
			value: 500,
		},
	},
	{
		id: 2008,
		name: '2008.name',
		rarity: 3,
		icon: 'T_Resource_Weapon_Exp03',
		description: '2008.description',
		category: 'Weapon',
		type: 'WeaponExp',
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
			kind: 'AddWeaponExpItem',
			rawValue: 2000,
			value: 2000,
		},
	},
	{
		id: 2009,
		name: '2009.name',
		rarity: 4,
		icon: 'T_Resource_Weapon_Exp04',
		description: '2009.description',
		category: 'Weapon',
		type: 'WeaponExp',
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
			kind: 'AddWeaponExpItem',
			rawValue: 8000,
			value: 8000,
		},
	},
	{
		id: 2010,
		name: '2010.name',
		rarity: 5,
		icon: 'T_Resource_Weapon_Exp05',
		description: '2010.description',
		category: 'Weapon',
		type: 'WeaponExp',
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
			kind: 'AddWeaponExpItem',
			rawValue: 20000,
			value: 20000,
		},
	},
	{
		id: 12001,
		name: '12001.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12001.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12002,
		name: '12002.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12002.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12003,
		name: '12003.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12003.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12004,
		name: '12004.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12004.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12005,
		name: '12005.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12005.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12006,
		name: '12006.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12006.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12007,
		name: '12007.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12007.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12008,
		name: '12008.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12008.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12009,
		name: '12009.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12009.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12010,
		name: '12010.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12010.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12011,
		name: '12011.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12011.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12012,
		name: '12012.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12012.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12013,
		name: '12013.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12013.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12014,
		name: '12014.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12014.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12015,
		name: '12015.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12015.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12016,
		name: '12016.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12016.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12017,
		name: '12017.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12017.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12018,
		name: '12018.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12018.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12019,
		name: '12019.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12019.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12020,
		name: '12020.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12020.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12021,
		name: '12021.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12021.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12022,
		name: '12022.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12022.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12023,
		name: '12023.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12023.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12024,
		name: '12024.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12024.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12025,
		name: '12025.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12025.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12026,
		name: '12026.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12026.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12027,
		name: '12027.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12027.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12028,
		name: '12028.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12028.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12029,
		name: '12029.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12029.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12030,
		name: '12030.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12030.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12031,
		name: '12031.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12031.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12032,
		name: '12032.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12032.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12033,
		name: '12033.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12033.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12034,
		name: '12034.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12034.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12035,
		name: '12035.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12035.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12036,
		name: '12036.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12036.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12037,
		name: '12037.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12037.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12038,
		name: '12038.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12038.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12039,
		name: '12039.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12039.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12040,
		name: '12040.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12040.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12041,
		name: '12041.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12041.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12042,
		name: '12042.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12042.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12043,
		name: '12043.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12043.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12044,
		name: '12044.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12044.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12045,
		name: '12045.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12045.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12046,
		name: '12046.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12046.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12047,
		name: '12047.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12047.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12048,
		name: '12048.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12048.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12049,
		name: '12049.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12049.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12050,
		name: '12050.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12050.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12051,
		name: '12051.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12051.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12052,
		name: '12052.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12052.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12053,
		name: '12053.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12053.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12054,
		name: '12054.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12054.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12055,
		name: '12055.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12055.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12056,
		name: '12056.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12056.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12057,
		name: '12057.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12057.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12058,
		name: '12058.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12058.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12059,
		name: '12059.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12059.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12060,
		name: '12060.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12060.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12061,
		name: '12061.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12061.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12062,
		name: '12062.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12062.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12063,
		name: '12063.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12063.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12064,
		name: '12064.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12064.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12065,
		name: '12065.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12065.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12066,
		name: '12066.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12066.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12067,
		name: '12067.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12067.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12068,
		name: '12068.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12068.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12069,
		name: '12069.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12069.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12070,
		name: '12070.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12070.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12071,
		name: '12071.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12071.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12072,
		name: '12072.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12072.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12073,
		name: '12073.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12073.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12074,
		name: '12074.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12074.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12075,
		name: '12075.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12075.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12076,
		name: '12076.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12076.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12077,
		name: '12077.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12077.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12078,
		name: '12078.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12078.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12079,
		name: '12079.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12079.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12080,
		name: '12080.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12080.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12081,
		name: '12081.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12081.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12082,
		name: '12082.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12082.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12083,
		name: '12083.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12083.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12084,
		name: '12084.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12084.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12085,
		name: '12085.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12085.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12086,
		name: '12086.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12086.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12087,
		name: '12087.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12087.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12088,
		name: '12088.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12088.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12089,
		name: '12089.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12089.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12090,
		name: '12090.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12090.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12091,
		name: '12091.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12091.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12092,
		name: '12092.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12092.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12093,
		name: '12093.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12093.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12094,
		name: '12094.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12094.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12095,
		name: '12095.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12095.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12096,
		name: '12096.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12096.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12097,
		name: '12097.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12097.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12098,
		name: '12098.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12098.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12099,
		name: '12099.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12099.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12100,
		name: '12100.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12100.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12101,
		name: '12101.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12101.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12102,
		name: '12102.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12102.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12103,
		name: '12103.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12103.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12104,
		name: '12104.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12104.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12105,
		name: '12105.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12105.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12106,
		name: '12106.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12106.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12107,
		name: '12107.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12107.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12108,
		name: '12108.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12108.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12109,
		name: '12109.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12109.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12110,
		name: '12110.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12110.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12111,
		name: '12111.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12111.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12112,
		name: '12112.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12112.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12113,
		name: '12113.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12113.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12114,
		name: '12114.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12114.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12115,
		name: '12115.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12115.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12116,
		name: '12116.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12116.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12117,
		name: '12117.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12117.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12118,
		name: '12118.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part03',
		description: '12118.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12119,
		name: '12119.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12119.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12120,
		name: '12120.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12120.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12121,
		name: '12121.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12121.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12122,
		name: '12122.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12122.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12123,
		name: '12123.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12123.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12124,
		name: '12124.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12124.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12125,
		name: '12125.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12125.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12126,
		name: '12126.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12126.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12127,
		name: '12127.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12127.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12128,
		name: '12128.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12128.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12129,
		name: '12129.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12129.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12130,
		name: '12130.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12130.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12131,
		name: '12131.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12131.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12132,
		name: '12132.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12132.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12133,
		name: '12133.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12133.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12134,
		name: '12134.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12134.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12135,
		name: '12135.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12135.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12136,
		name: '12136.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12136.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12137,
		name: '12137.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12137.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12138,
		name: '12138.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part01',
		description: '12138.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12139,
		name: '12139.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12139.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12140,
		name: '12140.name',
		rarity: 5,
		icon: 'T_Melee_Weapon_Part02',
		description: '12140.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12141,
		name: '12141.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part02',
		description: '12141.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12142,
		name: '12142.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part03',
		description: '12142.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 12143,
		name: '12143.name',
		rarity: 5,
		icon: 'T_Range_Weapon_Part01',
		description: '12143.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 3000013,
		name: '3000013.name',
		rarity: 4,
		icon: 'T_Range_Weapon_Part02',
		description: '3000013.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 3000014,
		name: '3000014.name',
		rarity: 4,
		icon: 'T_Range_Weapon_Part03',
		description: '3000014.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	},
	{
		id: 3000015,
		name: '3000015.name',
		rarity: 4,
		icon: 'T_Range_Weapon_Part01',
		description: '3000015.description',
		category: 'Weapon',
		type: 'WeaponMaterial',
		source: [
			{
				text: 'sources.entries.access.walnut',
				kind: 'walnut',
			},
		],
	}
];
