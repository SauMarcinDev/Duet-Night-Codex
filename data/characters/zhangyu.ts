import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const tabetheSSpeciality: LevelableNode = {
	id: 230101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Zhangyu01",
	video: "Video_Zhangyu_Skill01.mp4",
	name: "skills.230101.name",
	description: "skills.230101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: "skills.2301.Rate",
			values: { base: 37, incremental: 7 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SkillDmgUp,
			values: { base: 16, incremental: 4 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SkillDmgUpTime,
			values: 8,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const brawlForJustice: LevelableNode = {
	id: 230102,
	category: "Summon",
	skillFlags: ["Summon", "AOE"],
	icon: "T_Skill_Zhangyu02",
	video: "Video_Zhangyu_Skill02.mp4",
	name: "skills.230102.name",
	description: "skills.230102.description",
	descriptionSections: [
		{
			title: "skills.2301.term_Summon",
			description: "skills.2301.term_exp_Summon",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 50,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.SummonedDamage,
			values: { base: 53, incremental: 13 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.SummonedDuration,
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const haveTricksWillTravel: LevelableNode = {
	id: 230103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Zhangyu03",
	name: "skills.230103.name",
	description: "skills.230103.description",
	descriptionSections: [
		{
			title: "skills.2301.term_Summon",
			description: "skills.2301.term_exp_Summon",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			values: { base: 6.5, incremental: 1.5 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SummonedDamage,
			values: { base: 53, incremental: 13 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.SummonedDuration,
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 230104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.230104.name",
	description: "skills.230104.description",
	attributes: [
		{
			label: SKILL_ATTR.CritUpPerStack,
			value: 8,
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.Duration,
			value: 12,
			suffix: "Second",
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 100003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.100003.name",
	description: "skills.100003.description",
	attributes: [
		{
			label: SKILL_ATTR.SkillDmgUp,
			value: 8,
			isPercentage: true,
		},
	]
};

export const ZHANGYU: Character = {
	id: 2301,
	internalName: "Zhangyu",
	name: "name",
	element: "Hydro",
	images: {
		icon: "T_Icon_Zhangyu",
		head: "T_Head_Zhangyu",
		splash: "T_Bust_Zhangyu",
		miniSplash: "T_Menu_Zhangyu",
		piece: "T_CharPiece_Zhangyu",
		walnut: "T_Walnut_Char_Zhangyu",
		miniNormal: "T_Normal_Mini_Zhangyu",
	},
	roles: ["Support", "Summon", "CrowdControl"],
	bestPlayStyle: "CombatPartner",
	preferredMelee: "Sword",
	preferredRanged: "Bow",
	baseStats: {
		atk: 17,
		hp: 115,
		shield: 115,
		def: 300,
		sanity: 150,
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
			combatSkill: tabetheSSpeciality,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: brawlForJustice,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: haveTricksWillTravel,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
		},
		2: {
			description: "introns.iLvl2",
			values: [{ value: 10, isPercentage: true }],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [{ value: 2, isPercentage: true }],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 280, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "10-12",
		allegiance: "profile.allegiance",
		traits: ["Piscator", "Impression: Chaos", "Astute Mind"],
	},
	recommendedAttr: ["Sanity", "SkillDuration", "SkillEfficiency"],
};
