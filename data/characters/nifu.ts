import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const lunarHunt: LevelableNode = {
	id: 150211,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Nifu01_1",
	video: "Video_Nifu_Skill01.mp4",
	name: "skills.150211.name",
	description: "skills.150211.description",
	descriptionSections: [
		{
			title: "skills.1502.term_Skill01",
			description: "skills.1502.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 12,
			scalingWith: ["skillEfficiency"],
			isPercentage: false,
		},
		{
			label: "skills.1502.Skill01Damage1",
			values: { base: 1132, incremental: 252 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.1502.section_skill01_01",
		},
		{
			label: "skills.1502.Skill01Radius1",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.1502.section_skill01_01",
		},
		{
			label: "skills.1502.Skill01Buff2",
			values: 30,
			isPercentage: true,
			group: "skills.1502.section_skill01_01",
		},
		{
			label: "skills.1502.Skill01BuffTime2",
			values: 3,
			suffix: "Second",
			group: "skills.1502.section_skill01_01",
		},
		{
			label: "skills.1502.Skill01Damage2",
			values: { base: 1132, incremental: 252 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.1502.section_skill01_02",
		},
		{
			label: "skills.1502.Skill01Radius2",
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.1502.section_skill01_02",
		},
		{
			label: "skills.1502.Skill01Buff1",
			values: 25,
			isPercentage: true,
			group: "skills.1502.section_skill01_02",
		},
		{
			label: "skills.1502.Skill01BuffTime1",
			values: 3,
			suffix: "Second",
			group: "skills.1502.section_skill01_02",
		},
	]
};

const mistySeaRequiem: LevelableNode = {
	id: 150202,
	category: "Buff",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Nifu02",
	video: "Video_Nifu_Skill02.mp4",
	name: "skills.150202.name",
	description: "skills.150202.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 120,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.TriggerProbUp,
			values: 60,
			isPercentage: true,
		},
		{
			label: "skills.1502.Skill02BuffTime",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.1502.Skill02Rate",
			values: 100,
			isPercentage: true,
		},
		{
			label: "skills.1502.Skill02Radius1",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1502.Skill02Radius1",
			values: { base: 2264, incremental: 504 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1502.Skill02Radius2",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
	]
};

const interwovenCries: LevelableNode = {
	id: 150203,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Nifu03",
	name: "skills.150203.name",
	description: "skills.150203.description",
	attributes: [
		{
			label: "skills.1502.Skill03Rate",
			values: { base: 14, incremental: 4 },
			isPercentage: true,
			suffix: SKILL_ATTR.RangedTriggerProb,
		},
		{
			label: "skills.1502.Skill03MaxRate",
			values: 50,
			isPercentage: true,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 150204,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.150204.name",
	description: "skills.150204.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			value: 50,
			isPercentage: true,
		},
	]
};

const teamBuffNode: StaticNode = {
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

export const NIFU: Character = {
	id: 1502,
	internalName: "Nifu",
	name: "name",
	element: "Lumino",
	images: {
		icon: "T_Icon_Nifu",
		head: "T_Head_Nifu",
		splash: "T_Bust_Nifu",
		miniSplash: "T_Menu_Nifu",
		piece: "T_CharPiece_Nifu",
		walnut: "T_Walnut_Char_Nifu",
		miniNormal: "T_Normal_Mini_Nifu",
	},
	roles: ["DPS", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Katana",
	preferredRanged: "Pistol",
	baseStats: {
		atk: 21,
		hp: 105,
		shield: 105,
		def: 255,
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
			combatSkill: lunarHunt,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: mistySeaRequiem,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		passiveLine: {
			corePassive: interwovenCries,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [
				{ value: 15, isPercentage: true },
				{ value: 65, isPercentage: true },
			],
		},
		2: {
			description: "introns.iLvl2",
			values: [{ value: 75, isPercentage: true }],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [
				{ value: 50, isPercentage: true },
				{ value: 25, isPercentage: true },
			],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 25, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "29-02",
		allegiance: "profile.allegiance",
		traits: ["Impression: Empathy", "Impression: Empathy", "Fortune Favour"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillEfficiency"],
};
