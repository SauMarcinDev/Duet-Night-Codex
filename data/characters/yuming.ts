import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const precipitousThunderfall: LevelableNode = {
	id: 420101,
	category: "Buff",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Yuming01",
	video: "Video_Yuming_Skill01.mp4",
	name: "skills.420101.name",
	description: "skills.420101.description",
	descriptionSections: [
		{
			title: "skills.4201.term_FallAttack",
			description: "skills.4201.term_exp_FallAttack",
		},
		{
			title: "skills.4201.term_Marks",
			description: "skills.4201.term_exp_Marks",
		},
		{
			title: "skills.4201.term_BonusAttack",
			description: "skills.4201.term_exp_BonusAttack",
		},
		{
			title: "skills.4201.term_SuperFallAttack",
			description: "skills.4201.term_exp_SuperFallAttack",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 24,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.4201.FallAttackDamage",
			values: { base: 193, incremental: 23 },
			isPercentage: true,
		},
		{
			label: "skills.4201.FallAttackExtraRate",
			values: { base: 667, incremental: 148 },
			isPercentage: true,
		},
		{
			label: "skills.4201.FallAttackRadius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.4201.ThunderDamage",
			values: { base: 141, incremental: 32 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.4201.ThunderDamageRadius",
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.DmgUp,
			values: { base: 14, incremental: 4 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.DmgUpDuration,
			values: 8,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
	]
};

const grimscales: LevelableNode = {
	id: 420102,
	category: "Buff",
	skillFlags: ["HighDamage", "AOE", "Buff"],
	icon: "T_Skill_Yuming02",
	video: "Video_Yuming_Skill02.mp4",
	name: "skills.420102.name",
	description: "skills.420102.description",
	descriptionSections: [
		{
			title: "skills.4201.term_Summon",
			description: "skills.4201.term_exp_Summon",
		},
		{
			title: "skills.4201.term_Skill2Buff",
			description: "skills.4201.term_exp_Skill2Buff",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 100,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.SkillDamage,
			values: { base: 1711, incremental: 381 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.SkillDamageRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.4201.Skill02SummonHp",
			values: { base: 37, incremental: 7 },
			isPercentage: true,
			suffix: SKILL_ATTR.MaxHp,
		},
		{
			label: "skills.4201.DebuffRadius",
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.4201.ExThunderDamage",
			values: { base: 971, incremental: 216 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
	]
};

const soaringSkyHigh: LevelableNode = {
	id: 420103,
	category: "Passive",
	skillFlags: ["Buff", "LongDuration"],
	icon: "T_Skill_Yuming03",
	name: "skills.420103.name",
	description: "skills.420103.description",
	attributes: [
		{
			label: SKILL_ATTR.DmgUp,
			values: { base: 23.2, incremental: 5.2 },
			isPercentage: true,
		},
	]
};

const thunderRoars: StaticNode = {
	id: 420104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.420104.name",
	description: "skills.420104.description",
};

const gallopNorthwestward: StaticNode = {
	id: 420191,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.420191.name",
	description: "skills.420191.description",
	attributes: [
		{
			label: "Morale Boost",
			value: 15,
			isPercentage: true,
		},
	]
};

export const YUMING: Character = {
	id: 4201,
	internalName: "Yuming",
	name: "name",
	element: "Electro",
	released: true,
	releaseDate: "09/03/2026",
	images: {
		icon: "T_Icon_Yuming",
		head: "T_Head_Yuming",
		splash: "T_Bust_Yuming",
		miniSplash: "T_Menu_Yuming",
		piece: "T_CharPiece_Yuming",
		walnut: "T_Walnut_Char_Yuming",
		miniNormal: "T_Normal_Mini_Yuming",
	},
	roles: ["DPS", "WeaponDMG", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Polearm",
	preferredRanged: "Machinegun",
	baseStats: {
		atk: 22,
		hp: 150,
		shield: 50,
		def: 300,
		sanity: 200,
	},
	advancedStats: {
		skillIntensity: 100,
		skillRange: 100,
		skillDuration: 100,
		skillEfficiency: 100,
		morale: 0,
		resolve: 0,
	},
	characterSkillTree: {
		combatLine: {
			combatSkill: precipitousThunderfall,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: grimscales,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: soaringSkyHigh,
			extraEffect: thunderRoars,
			teamBuff: gallopNorthwestward,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [
				{ value: 0.6 },
				{ value: 30, isPercentage: true },
				{ value: 8 },
			],
		},
		2: {
			description: "introns.iLvl2",
			values: [{ value: 160, isPercentage: true }],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [
				{ value: 12, isPercentage: true },
				{ value: 36, isPercentage: true },
			],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [
				{ value: 25, isPercentage: true },
				{ value: 6 },
				{ value: 130, isPercentage: true },
				{ value: 6 },
			],
		},
	},
	profileStats: {
		gender: "Male",
		birthplace: "profile.birthplace",
		birthday: "11-11",
		allegiance: "profile.allegiance",
		traits: ["Impression: Morality", "Rapt Attention", "Gleaner"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
