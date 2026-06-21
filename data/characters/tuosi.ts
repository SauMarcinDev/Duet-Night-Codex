import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const recitativo: LevelableNode = {
	id: 110301,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Tuosi01_1",
	video: "Video_Tuosi_Skill01.mp4",
	name: "skills.110301.name",
	description: "skills.110301.description",
	descriptionSections: [
		{
			title: "skills.1103.term_Skill01",
			description: "skills.1103.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.1103.section_skill01_01"
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 164, incremental: 35 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.1103.section_skill01_01"
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.1103.section_skill01_01"
		},
		{
			label: "skills.1103.MarkSustain",
			values: 8,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.1103.section_skill01_01"
		},
		{
			label: SKILL_ATTR.SpCost,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.1103.section_skill01_02"
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 249, incremental: 56 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.1103.section_skill01_02"
		},
		{
			label: "skills.1103.Skill01SkillRange",
			values: 30,
			isPercentage: true,
			group: "skills.1103.section_skill01_02"
		},
		{
			label: "skills.1103.Skill01Sustain",
			values: 5,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.1103.section_skill01_02"
		},
	]
};

const curtainUp: LevelableNode = {
	id: 110302,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Tuosi02_On",
	video: "Video_Tuosi_Skill02.mp4",
	name: "skills.110302.name",
	description: "skills.110302.description",
	descriptionSections: [
		{
			title: "skills.1103.term_Combo",
			description: "skills.1103.term_exp_Combo",
		},
		{
			title: "skills.1103.term_Finish",
			description: "skills.1103.term_exp_Finish",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],

		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 30, // Acts like 31 but written is 26
			isPercentage: false,
			scalingWith: ["skillEfficiency", "skillDuration"],

		},
		{
			label: "skills.1103.ComboDamage1",
			values: { base: 725, incremental: 161 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],

		},
		{
			label: "skills.1103.ComboDamage2",
			values: { base: 725, incremental: 161 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1103.ComboDamage3",
			values: { base: 486, incremental: 107 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1103.ComboDamage4",
			values: { base: 1872, incremental: 416 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1103.FallAttackDamage",
			values: { base: 1935, incremental: 429 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1103.DamageRadius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1103.RayDamage",
			values: { base: 428, incremental: 94 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1103.RayLength",
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1103.Restore",
			values: 0.6,
			isPercentage: true,
			suffix: SKILL_ATTR.MaxSp,
		},
		{
			label: "skills.1103.MarkRate",
			values: { base: 91, incremental: 21 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1103.MarkRestore1",
			values: 10,
			isPercentage: false,
		},
		{
			label: "skills.1103.MarkRestore2",
			values: 6,
			isPercentage: true,
			suffix: SKILL_ATTR.MaxSp
		},
	]
};

const onStage: LevelableNode = {
	id: 110303,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Tuosi03",
	name: "skills.110303.name",
	description: "skills.110303.description",
	descriptionSections: [
		{
			title: "skills.1103.term_HyperForm",
			description: "skills.1103.term_exp_HyperForm",
		},
	],
	attributes: [
		{
			label: "skills.1103.SpToAtk",
			values: { base: 25, incremental: 5 },
			isPercentage: true,
			suffix: SKILL_ATTR.MaxSp,
			group: "skills.1103.section_skill03_01"
		},
		{
			label: "skills.1103.MaxAtk",
			values: 315,
			isPercentage: false,
			group: "skills.1103.section_skill03_01"
		},
		{
			label: "skills.1103.Skill01Msp1",
			values: 20,
			isPercentage: false,
			group: "skills.1103.section_skill03_01"
		},
		{
			label: "skills.1103.Skill01Msp2",
			values: 20,
			isPercentage: false,
			group: "skills.1103.section_skill03_01"
		},
		{
			label: "skills.1103.Skill02Msp",
			values: 30,
			isPercentage: false,
			group: "skills.1103.section_skill03_01"
		},
		{
			label: "skills.1103.ExSpToAtk",
			values: { base: 25, incremental: 5 },
			isPercentage: true,
			suffix: SKILL_ATTR.MaxSp,
			group: "skills.1103.section_skill03_02"
		},
		{
			label: "skills.1103.LimitOff",
			values: 315,
			isPercentage: false,
			group: "skills.1103.section_skill03_02"
		},
		{
			label: "skills.1103.SspCost",
			values: 30,
			isPercentage: false,
			group: "skills.1103.section_skill03_02"
		},
		{
			label: SKILL_ATTR.SkillSpeedUp,
			values: 30,
			isPercentage: true,
			group: "skills.1103.section_skill03_02"
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 110304,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.110304.name",
	description: "skills.110304.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			value: 66.7,
			isPercentage: true,
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 110003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.110003.name",
	description: "skills.110003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const TUOSI: Character = {
	id: 1103,
	internalName: "Tuosi",
	name: "name",
	element: "Umbro",
	images: {
		icon: "T_Icon_Tuosi",
		head: "T_Head_Tuosi",
		splash: "T_Bust_Tuosi",
		miniSplash: "T_Menu_Tuosi",
		piece: "T_CharPiece_Tuosi",
		walnut: "T_Walnut_Char_Tuosi",
		miniNormal: "T_Normal_Mini_Tuosi",
	},
	roles: ["DPS", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Claymore",
	preferredRanged: "Shotgun",
	baseStats: {
		atk: 21,
		hp: 130,
		shield: 130,
		def: 330,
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
			combatSkill: recitativo,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: curtainUp,
			statBoost1: SHARED_NODES.SKILL_EFFICIENCY_5,
			statBoost2: SHARED_NODES.SKILL_EFFICIENCY_7_5,
		},
		passiveLine: {
			corePassive: onStage,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [{ value: 1.5, isPercentage: true }],
		},
		2: {
			description: "introns.iLvl2",
			values: [{ value: 25, isPercentage: true }],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [{ value: 110, isPercentage: true }],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 90, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Male",
		birthplace: "profile.birthplace",
		birthday: "09-10",
		allegiance: "profile.allegiance",
		traits: ["Adventurer", "Impression: Chaos", "Impression: Chaos"],
	},
	recommendedAttr: ["ATK", "Sanity", "SkillIntensity", "SkillRange", "SkillEfficiency"],
};
