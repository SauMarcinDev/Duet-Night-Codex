import { title } from "process";
import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const totPopper: LevelableNode = {
	id: 310301,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Yeer01",
	video: "Video_Yeer_Skill01.mp4",
	name: "skills.310301.name",
	description: "skills.310301.description",
	descriptionSections: [
		{
			title: "skills.3103.term_Summon01",
			description: "skills.3103.term_exp_Summon01",
		},
		{
			title: "skills.3103.term_Summon02",
			description: "skills.3103.term_exp_Summon02",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 15,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: "skills.3103.BombDamage",
			values: { base: 502, incremental: 112 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3103.ExBombDamage",
			values: { base: 836, incremental: 186 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.CrossDamageLength,
			values: 15,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: SKILL_ATTR.CrossDamageWidth,
			values: 4,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
	]
};

const nightmareSGrasp: LevelableNode = {
	id: 310302,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Yeer02_On",
	video: "Video_Yeer_Skill02.mp4",
	name: "skills.310302.name",
	description: "skills.310302.description",
	descriptionSections: [
		{
			title: "skills.3103.term_Skill02",
			description: "skills.3103.term_exp_Skill02",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: "skills.3103.DomainLifeTime",
			values: 15,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.3103.section_skill02_01"
		},
		{
			label: "skills.3103.DomainRadius",
			values: 20,
			suffix: "Meter",
			group: "skills.3103.section_skill02_01",
		},
		{
			label: "skills.3103.DomainDebuff",
			values: 40,
			isPercentage: true,
			group: "skills.3103.section_skill02_01",
		},
		{
			label: "skills.3103.DomainDamage",
			values: { base: 695, incremental: 155 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.3103.section_skill02_01",
		},
		{
			label: "skills.3103.DomainBuffRate",
			values: { base: 278, incremental: 62 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.3103.section_skill02_01",
		},
		{
			label: "skills.3103.DomainSpRecover",
			values: 2,
			isPercentage: false,
			group: "skills.3103.section_skill02_01",
		},
	]
};

const theRulesOfBomb: LevelableNode = {
	id: 310303,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Yeer03",
	name: "skills.310303.name",
	description: "skills.310303.description",
	attributes: [
		{
			label: "skills.3103.YeerFallDamage",
			values: { base: 213, incremental: 46 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3103.YeerFallRange",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 310304,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.310304.name",
	description: "skills.310304.description",
	attributes: [
		{
			label: "skills.3103.BuffSkillEff",
			value: 8,
			isPercentage: true,
		},
		{
			label: "skills.3103.BuffLastTime",
			value: 5,
			suffix: "Second",
			isPercentage: false,
			scalingWith: ["skillDuration"]
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 310001,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.310001.name",
	description: "skills.310001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const YEER: Character = {
	id: 3103,
	internalName: "Yeer",
	name: "name",
	element: "Pyro",
	images: {
		icon: "T_Icon_Yeer",
		head: "T_Head_Yeer",
		splash: "T_Bust_Yeer",
		miniSplash: "T_Menu_Yeer",
		piece: "T_CharPiece_Yeer",
		walnut: "T_Walnut_Char_Yeer",
		miniNormal: "T_Normal_Mini_Yeer",
	},
	roles: ["DPS", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Sword",
	preferredRanged: "Shotgun",
	baseStats: {
		atk: 21,
		hp: 96,
		shield: 96,
		def: 288,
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
			combatSkill: totPopper,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: nightmareSGrasp,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: theRulesOfBomb,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: [1, 2]
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: 60,
			isPercentage: true,
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: 45,
			isPercentage: true,
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
		},
	},
	profileStats: {
		gender: "Male",
		birthplace: "profile.birthplace",
		birthday: "21-12",
		allegiance: "profile.allegiance",
		traits: ["Tamer", "Impression: Wisdom", "Astute Mind"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillEfficiency"],
};
