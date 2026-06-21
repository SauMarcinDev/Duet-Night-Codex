import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const pyrolyticCleaning: LevelableNode = {
	id: 310201,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Xier01",
	video: "Video_Xier_Skill01.mp4",
	name: "skills.310201.name",
	description: "skills.310201.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 15,
			scalingWith: ["skillEfficiency", "skillDuration"]
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 73, incremental: 15 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.SpRecoveryProb,
			values: { base: 13, incremental: 3 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SpRecovery,
			values: 5,
		},
		{
			label: "skills.3102.Skill01LaserLength",
			values: 15,
			suffix: "Meter",
			isPercentage: false,
			scalingWith: ["skillRange"]
		},
	]
};

const wholeheartedService: LevelableNode = {
	id: 310202,
	category: "Summon",
	skillFlags: ["Summon", "AOE"],
	icon: "T_Skill_Xier02",
	video: "Video_Xier_Skill02.mp4",
	name: "skills.310202.name",
	description: "skills.310202.description",
	descriptionSections: [
		{
			title: "skills.3102.term_Debuff",
			description: "skills.3102.term_exp_Debuff",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 353, incremental: 78 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.3102.SmallFunnelDamage",
			values: { base: 229, incremental: 51 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3102.BigFunnelDamage",
			values: { base: 352, incremental: 79 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3102.Skill02FunnelRadius",
			values: 15,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.3102.Skill02FunnelLifeTime",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const automaticSanitizing: LevelableNode = {
	id: 310203,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Xier03",
	name: "skills.310203.name",
	description: "skills.310203.description",
	descriptionSections: [
		{
			title: "skills.3102.term_Buff",
			description: "skills.3102.term_exp_Buff",
		},
	],
	attributes: [
		{
			label: "skills.3102.DodgeBuff",
			values: { base: 13, incremental: 3 },
			isPercentage: true,
		},
		{
			label: "skills.3102.BuffLastTime",
			values: 6,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 310204,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.310204.name",
	description: "skills.310204.description",
};

const teamBuffNode: StaticNode = {
	id: 310003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.310003.name",
	description: "skills.310003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const XIER: Character = {
	id: 3102,
	internalName: "Xier",
	name: "name",
	element: "Pyro",
	released: false,
	images: {
		icon: "T_Icon_Xier",
		head: "T_Head_Xier",
		splash: "T_Bust_Xier",
		miniSplash: "T_Menu_Xier",
		piece: "T_CharPiece_Xier",
		walnut: "T_Walnut_Char_Xier",
		miniNormal: "T_Normal_Mini_Xier",
	},
	roles: ["DPS", "SkillDMG", "WeaponDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Dualblade",
	preferredRanged: "Cannon",
	baseStats: {
		atk: 27,
		hp: 90,
		shield: 90,
		def: 265,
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
			combatSkill: pyrolyticCleaning,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: wholeheartedService,
			statBoost1: SHARED_NODES.MULTISHOOT_15,
			statBoost2: SHARED_NODES.MULTISHOOT_22_5,
		},
		passiveLine: {
			corePassive: automaticSanitizing,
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
			values: [
				{ value: 90, isPercentage: true },
				{ value: 2 },
			],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [
				{ value: 25, isPercentage: true },
				{ value: 12 },
			],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 50, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "20-07",
		allegiance: "profile.allegiance",
		traits: ["Tamer", "Impression: Wisdom", "Fortune Favour"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillEfficiency", "SkillDuration", "SkillRange"],
};
