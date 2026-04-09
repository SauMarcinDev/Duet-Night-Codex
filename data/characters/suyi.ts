import { SHARED_NODES } from "../shared/statBoosts";
import { Character, FORMULA as F, FORMULA_STAT, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const cruise: LevelableNode = {
	id: 150401,
	category: "DMG",
	skillFlags: ["HighDamage", "Utility"],
	icon: "T_Skill_Suyi01_On",
	video: "Video_Suyi_Skill01.mp4",
	name: "skills.150401.name",
	description: "skills.150401.description",
	attributes: [
		{
			label: "skills.1504.Skill01_SecondSpChangeScd01",
			formula: [
				F.value(1),
				F.text("/"),
				F.value(0.2, { suffix: "Second" }),
			],
		},
		{
			label: "skills.1504.Skill01_SecondSpChangeScd02",
			formula: [
				F.value(1),
				F.text("/"),
				F.value(0.2, { suffix: "Second" }),
			],
		},
		{
			label: "skills.1504.Skill01_SecondSpRecover",
			formula: [
				F.value(2),
				F.text("/"),
				F.value(0.2, { suffix: "Second" }),
			],
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 856, incremental: 191 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
	]
};

const artificerArmament: LevelableNode = {
	id: 150402,
	category: "Summon",
	skillFlags: ["Summon", "Transform", "Buff"],
	icon: "T_Skill_Suyi02_On",
	video: "Video_Suyi_Skill02.mp4",
	name: "skills.150402.name",
	description: "skills.150402.description",
	descriptionSections: [
		{
			title: "skills.1504.term_Skill02_01",
			description: "skills.1504.term_exp_Skill02_01",
		},
		{
			title: "skills.1504.term_Skill02_02",
			description: "skills.1504.term_exp_Skill02_02",
		},
		{
			title: "skills.1504.term_Skill02_03",
			description: "skills.1504.term_exp_Skill02_03",
		},
	],
	attributes: [
		{
			label: "skills.1504.Skill02_BulletNumPer",
			formula: [
				F.text("attributes.RangedBulletMax"),
				F.multiply(F.value(50, { isPercentage: true, basedOn: FORMULA_STAT.MaxAmmo })),
			],
		},
		{
			label: "skills.1504.Skill02_Damage01",
			values: { base: 4183, incremental: 930 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1504.Skill02_Range01",
			values: 25,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1504.Skill02_Damage02",
			values: { base: 385, incremental: 87 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1504.Skill02_Range02",
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1504.Skill02_Damage03",
			values: { base: 313, incremental: 69 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1504.Skill02_Range03",
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1504.Skill02_BuffLastTime",
			values: 24,
			scalingWith: ["skillDuration"],
		},
		{
			label: SKILL_ATTR.MoraleUp,
			values: 6,
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SpCostMin,
			values: 30,
			scalingWith: ["skillEfficiency"],
		},
	]
};

const artificerKinetics: LevelableNode = {
	id: 150403,
	category: "Passive",
	skillFlags: ["AOE", "Buff", "Utility"],
	icon: "T_Skill_Suyi03",
	name: "skills.150403.name",
	description: "skills.150403.description",
	descriptionSections: [
		{
			title: "skills.1504.term_Passive_01",
			description: "skills.1504.term_exp_Passive_01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpRecovery,
			values: 1,
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 2091, incremental: 465 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.BonusDmg,
			values: { base: 81, incremental: 19 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
	]
};

const offenseDefenseIntegration: StaticNode = {
	id: 150404,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.150404.name",
	description: "skills.150404.description",
	descriptionSections: [
		{
			title: "skills.1504.term_ExtraPassive_01",
			description: "skills.1504.term_exp_ExtraPassive_01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.Shield,
			value: 500,
			isPercentage: true,
		},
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

export const SUYI: Character = {
	id: 1504,
	internalName: "Suyi",
	name: "name",
	element: "Lumino",
	released: true,
	releaseDate: "07/04/2026",
	images: {
		icon: "T_Icon_Suyi",
		head: "T_Head_Suyi",
		splash: "T_Bust_Suyi",
		miniSplash: "T_Menu_Suyi",
		piece: "T_CharPiece_Suyi",
		walnut: "T_Walnut_Char_Suyi",
		miniNormal: "T_Normal_Mini_Suyi",
	},
	roles: ["DPS", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Polearm",
	preferredRanged: "Shotgun",
	baseStats: {
		atk: 29,
		hp: 70,
		shield: 140,
		def: 220,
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
			combatSkill: cruise,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		ultimateLine: {
			ultimateSkill: artificerArmament,
			statBoost1: SHARED_NODES.MORALE_6,
			statBoost2: SHARED_NODES.MORALE_9,
		},
		passiveLine: {
			corePassive: artificerKinetics,
			extraEffect: offenseDefenseIntegration,
			teamBuff: whenTheSkyRanGold,
		},
	},
	introns: {
		1: {
			description: "introns.iLvl1",
		},
		2: {
			description: "introns.iLvl2",
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "09-09",
		allegiance: "profile.allegiance",
		traits: ["Impression: Wisdom", "Adventurer", "Rapt Attention"],
	},
	recommendedAttr: ["ATK", "Sanity", "SkillIntensity", "SkillRange"],
};
