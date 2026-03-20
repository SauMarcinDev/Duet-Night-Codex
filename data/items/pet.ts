import { Item } from '@/types';

export const PET: Item[] = [
	{
		id: 3002,
		name: '3002.name',
		rarity: 3,
		icon: 'T_Resource_PetFood02',
		description: '3002.description',
		category: 'Pet',
		type: 'PetFood',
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
		id: 3003,
		name: '3003.name',
		rarity: 4,
		icon: 'T_Resource_PetFood03',
		description: '3003.description',
		category: 'Pet',
		type: 'PetFood',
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
		id: 3004,
		name: '3004.name',
		rarity: 3,
		icon: 'T_Resource_PetExp01',
		description: '3004.description',
		category: 'Pet',
		type: 'PetExp',
		source: [
			{
				text: 'sources.entries.access.text_dailygoal',
				kind: 'quest',
			},
		],
		effect: {
			kind: 'AddPetExpItem',
			rawValue: 100,
			value: 100,
		},
	},
	{
		id: 3005,
		name: '3005.name',
		rarity: 4,
		icon: 'T_Resource_PetExp02',
		description: '3005.description',
		category: 'Pet',
		type: 'PetExp',
		effect: {
			kind: 'AddPetExpItem',
			rawValue: 300,
			value: 300,
		},
	},
	{
		id: 3006,
		name: '3006.name',
		rarity: 5,
		icon: 'T_Resource_PetExp03',
		description: '3006.description',
		category: 'Pet',
		type: 'PetExp',
		effect: {
			kind: 'AddPetExpItem',
			rawValue: 1000,
			value: 1000,
		},
	},
	{
		id: 3007,
		name: '3007.name',
		rarity: 5,
		icon: 'T_Resource_PetBreak',
		description: '3007.description',
		category: 'Pet',
		type: 'PetBreak',
		source: [
			{
				text: 'sources.entries.access.shop_abyss',
				kind: 'shop',
			},
		],
	},
	{
		id: 3008,
		name: '3008.name',
		rarity: 5,
		icon: 'T_Resource_PetFood04',
		description: '3008.description',
		category: 'Pet',
		type: 'PetFood',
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
	}
];
