import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const aurelianCaress: LevelableNode = {
	id: 210101,
	category: "Summon",
	skillFlags: ["Summon", "AOE"],
	icon: "T_Skill_Shuimu01",
	video: "Video_Shuimu_Skill01.mp4",
	name: "skills.210101.name",
	description: "skills.210101.description",
	descriptionSections: [
		{
			title: "skills.2101.term_Summon",
			description: "skills.2101.term_exp_Summon",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 35,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.SummonedDuration,
			values: 14,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: SKILL_ATTR.SummonedDamage,
			values: { base: 769, incremental: 171 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.SummonedDamageRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
	]
};

const ladaLovedew: LevelableNode = {
	id: 210102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Shuimu02",
	video: "Video_Shuimu_Skill02.mp4",
	name: "skills.210102.name",
	description: "skills.210102.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 75,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 924, incremental: 205 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.2101.Skill02",
			values: { base: 358, incremental: 80 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
	]
};

const trueloveTrial: LevelableNode = {
	id: 210103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Shuimu03",
	name: "skills.210103.name",
	description: "skills.210103.description",
	descriptionSections: [
		{
			title: "skills.2101.term_Dot",
			description: "skills.2101.term_exp_Dot",
		},
	],
	attributes: [
		{
			label: "skills.2101.DotSustain",
			values: 6,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.2101.DotDamage",
			values: { base: 71, incremental: 17 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.2101.DotRadius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 210104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.210104.name",
	description: "skills.210104.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			value: 25,
			isPercentage: true,
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 210003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.210003.name",
	description: "skills.210003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const SHUIMU: Character = {
	id: 2101,
	internalName: "Shuimu",
	name: "name",
	element: "Hydro",
		images: {
			icon: "T_Icon_Shuimu",
			head: "T_Head_Shuimu",
			splash: "T_Bust_Shuimu",
			miniSplash: "T_Menu_Shuimu",
			piece: "T_CharPiece_Shuimu",
			walnut: "T_Walnut_Char_Shuimu",
			miniNormal: "T_Normal_Mini_Shuimu",
		},
		skins: [
			{ id: "01" },
		],
		roles: ["DPS", "Summon", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Polearm",
	preferredRanged: "Cannon",
	baseStats: {
		atk: 25,
		hp: 100,
		shield: 100,
		def: 252,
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
			combatSkill: aurelianCaress,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: ladaLovedew,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		passiveLine: {
			corePassive: trueloveTrial,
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
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [{ value: 30, isPercentage: true }],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [
				{ value: 3, isPercentage: true },
				{ value: 15 },
				{ value: 50 },
			],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "20-03",
		allegiance: "profile.allegiance",
		traits: ["Piscator", "Impression: Empathy", "Impression: Empathy"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
