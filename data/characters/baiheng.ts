import { SHARED_NODES } from "../shared/statBoosts";
import { Character, FORMULA as F, FORMULA_STAT, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const subcelestialSolace: LevelableNode = {
	id: 240101,
	category: "Summon",
	skillFlags: ["Summon", "Utility", "Healing"],
	icon: "T_Skill_Baiheng01",
	video: "Video_Baiheng_Skill01.mp4",
	name: "skills.240101.name",
	description: "skills.240101.description",
	descriptionSections: [
		{
			title: "skills.2401.term_Summon",
			description: "skills.2401.term_exp_Summon",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 50,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.SummonedDamage,
			values: { base: 226, incremental: 49 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.SummonedEffectRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.SummonedDuration,
			values: 10,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: SKILL_ATTR.SummonedHeal,
			formula: [
				F.scaled({ base: 0.6, incremental: 0.1 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK, showBasedOn: true }),
				F.add(F.value(5)),
			],
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.SpRecovery,
			values: 12,
			isPercentage: false,
		},
	]
};

const holisticHarmony: LevelableNode = {
	id: 240102,
	category: "Support",
	skillFlags: ["AOE", "Shielding", "Buff", "HighDamage"],
	icon: "T_Skill_Baiheng02",
	video: "Video_Baiheng_Skill02.mp4",
	name: "skills.240102.name",
	description: "skills.240102.description",
	descriptionSections: [
		{
			title: "skills.2401.term_Skill02Buff",
			description: "skills.2401.term_exp_Skill02Buff",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 75,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.2401.Skill02Damage",
			values: { base: 524, incremental: 116 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.2401.Skill02DamageRadius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.OverES,
			formula: [
				F.scaled({ base: 2.7, incremental: 0.6 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK, showBasedOn: true }),
				F.add(F.value(80)),
			],
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.AtkSpeedUp,
			values: { base: 25, incremental: 5 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.AtkSpeedUpTime,
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.2401.Skill02SkillIntensityRate",
			values: { base: 12, incremental: 2 },
			isPercentage: true,
			suffix: SKILL_ATTR.SkillIntensity,
			group: "skills.2401.section_skill02_01",
		},
		{
			label: "skills.2401.MaxSkill02SkillIntensity",
			values: 120,
			isPercentage: true,
			group: "skills.2401.section_skill02_01",
		},
		{
			label: "skills.2401.Skill02BuffSustain",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.2401.section_skill02_01",
		},
	]
};

const archaeusRevival: LevelableNode = {
	id: 240103,
	category: "Passive",
	skillFlags: ["Buff", "LongDuration"],
	icon: "T_Skill_Baiheng03",
	name: "skills.240103.name",
	description: "skills.240103.description",
	attributes: [
		{
			label: SKILL_ATTR.SkillSpeedUpPerStack,
			values: { base: 3.9, incremental: 0.9 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SkillSpeedUpTime,
			values: 6,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
	]
};

const brimfulOfVitality: StaticNode = {
	id: 240104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.240104.name",
	description: "skills.240104.description",
	attributes: [
		{
			label: SKILL_ATTR.SkillIntenUp,
			value: 33,
			isPercentage: true,
			suffix: "skills.2401.PassiveBase",
		},
	]
};

const meridianSynergy: StaticNode = {
	id: 240191,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.240191.name",
	description: "skills.240191.description",
	attributes: [
		{
			label: SKILL_ATTR.DmgUpSkill,
			value: 10,
			isPercentage: true,
		},
	]
};

export const BAIHENG: Character = {
	id: 2401,
	internalName: "Baiheng",
	name: "name",
	element: "Hydro",
		images: {
			icon: "T_Icon_Baiheng",
			head: "T_Head_Baiheng",
			splash: "T_Bust_Baiheng",
			miniSplash: "T_Menu_Baiheng",
			piece: "T_CharPiece_Baiheng",
			walnut: "T_Walnut_Char_Baiheng",
			miniNormal: "T_Normal_Mini_Baiheng",
		},
		skins: [
			{ id: "01" },
		],
		roles: ["Support", "Healing", "SanityRecovery", "Summon"],
	bestPlayStyle: "CombatPartner",
	preferredMelee: "Swordwhip",
	preferredRanged: "Bow",
	baseStats: {
		atk: 23,
		hp: 105,
		shield: 105,
		def: 315,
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
			combatSkill: subcelestialSolace,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		ultimateLine: {
			ultimateSkill: holisticHarmony,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: archaeusRevival,
			extraEffect: brimfulOfVitality,
			teamBuff: meridianSynergy,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [{ value: 30, isPercentage: true }],
		},
		2: {
			description: "introns.iLvl2",
			values: [3],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [
				{ value: 3 },
				{ value: 12, isPercentage: true },
			],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 220, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "01-09",
		allegiance: "profile.allegiance",
		traits: ["Impression: Morality", "Keen Insight", "Keen Insight"],
	},
	recommendedAttr: ["Sanity", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
