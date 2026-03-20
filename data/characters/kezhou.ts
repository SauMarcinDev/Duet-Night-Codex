import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const driftOfYouth: LevelableNode = {
	id: 150301,
	category: "DMG",
	skillFlags: ["HighDamage", "Buff"],
	icon: "T_Skill_Kezhou01",
	video: "Video_Kezhou_Skill01.mp4",
	name: "skills.150301.name",
	description: "skills.150301.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 54, incremental: 12 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: SKILL_ATTR.AtkSpeedUp,
			values: { base: 21, incremental: 6 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.Duration,
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const lightswordsSliceStarryStreams: LevelableNode = {
	id: 150302,
	category: "DMG",
	skillFlags: ["Summon", "AOE", "HighDamage", "Buff"],
	icon: "T_Skill_Kezhou02_On",
	video: "Video_Kezhou_Skill02.mp4",
	name: "skills.150302.name",
	description: "skills.150302.description",
	descriptionSections: [
		{
			title: "skills.1503.term_Skill02_01",
			description: "skills.1503.term_exp_Skill02_01",
		},
		{
			title: "skills.1503.term_Skill02_02",
			description: "skills.1503.term_exp_Skill02_02",
		},
		{
			title: "skills.1503.term_Skill02",
			description: "skills.1503.term_exp_Skill02",
		},
	],
	attributes: [
		{
			label: "skills.1503.Skill02SpCostOpen",
			values: 100,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],

		},
		{
			label: "skills.1503.Skill02Damage01",
			values: { base: 368, incremental: 83 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],

		},
		{
			label: "skills.1503.Skill02Damage01Range",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],

		},
		{
			label: "skills.1503.Skill02Damage02",
			values: { base: 69, incremental: 14 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],

		},
		{
			label: "skills.1503.Skill02Damage02Rate",
			values: { base: 3.7, incremental: 0.7 },
			isPercentage: true,
			suffix: SKILL_ATTR.MeleeTriggerProb,
		},
		{
			label: "skills.1503.Skill02_Sword_RunAttack",
			values: { base: 64, incremental: 13 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02_Polearm_RunAttack",
			values: { base: 71, incremental: 15 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02_Claymore_RunAttack",
			values: { base: 63, incremental: 14 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02_Dualblade_RunAttack",
			values: { base: 37, incremental: 8 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02_Weapon_Other",
			values: { base: 3, incremental: 1 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02_Weapon_Change",
			values: { base: 128, incremental: 28 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02SpCostClose",
			values: 100,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.1503.section_skill02_02"
		},
		{
			label: "skills.1503.Skill02Damage03",
			values: { base: 703, incremental: 156 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.1503.section_skill02_02"
		},
		{
			label: "skills.1503.Skill02Damage03Range",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.1503.section_skill02_02"
		},
	]
};

const lifeAFleetingShiftingTide: LevelableNode = {
	id: 150303,
	category: "Passive",
	skillFlags: ["Buff"],
	icon: "T_Skill_Kezhou03",
	name: "skills.150303.name",
	description: "skills.150303.description",
	attributes: [
		{
			label: "skills.1503.PassiveValue",
			values: { base: 0.63, incremental: 0.13 },
			isPercentage: true,
		},
		{
			label: "skills.1503.Skill02SpCost01",
			values: 0.3,
			suffix: "skills.1503.PassiveValue01",
		},
		{
			label: "skills.1503.Skill02SpCost02",
			values: 0.3,
			suffix: "skills.1503.PassiveValue02",
		},
	]
};

const yetTheDrifterMarksTheChange: StaticNode = {
	id: 150304,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.150304.name",
	description: "skills.150304.description",
	attributes: [
		{
			label: "skills.1503.Passive2LastTime",
			value: 12,
			suffix: "Second"
		}
	]
};

const whenTheSkyRanGold: StaticNode = {
	id: 150003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.150003.name",
	description: "skills.150003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const KEZHOU: Character = {
	id: 1503,
	internalName: "Kezhou",
	name: "name",
	element: "Lumino",
	images: {
		icon: "T_Icon_Kezhou",
		head: "T_Head_Kezhou",
		splash: "T_Bust_Kezhou",
		miniSplash: "T_Menu_Kezhou",
		piece: "T_CharPiece_Kezhou",
		walnut: "T_Walnut_Char_Kezhou",
		miniNormal: "T_Normal_Mini_Kezhou",
	},
	roles: ["DPS", "WeaponDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Sword", //TODO: Add support for multiple preferred weapons
	preferredRanged: "Bow", //TODO: Add support for multiple preferred weapons
	baseStats: {
		atk: 25,
		hp: 135,
		shield: 135,
		def: 315,
		sanity: 180,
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
			combatSkill: driftOfYouth,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: lightswordsSliceStarryStreams,
			statBoost1: SHARED_NODES.WEAPON_CRIT_CHANCE_20,
			statBoost2: SHARED_NODES.WEAPON_CRIT_CHANCE_30,
		},
		passiveLine: {
			corePassive: lifeAFleetingShiftingTide,
			extraEffect: yetTheDrifterMarksTheChange,
			teamBuff: whenTheSkyRanGold,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: 0.7,
			isPercentage: true,
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: [90, 5, 2, 1],
			isPercentage: [true, false],
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: [25, 25],
			isPercentage: [true, false],
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: [3, 12],
			isPercentage: [true, false],
		},
	},
	profileStats: {
		gender: "Male",
		birthplace: "profile.birthplace",
		birthday: "01-11",
		allegiance: "profile.allegiance",
		traits: ["Adventurer", "Impression: Chaos", "Rapt Attention"],
	},
	recommendedAttr: ["ATK", "SkillDuration", "SkillEfficiency"],
};



