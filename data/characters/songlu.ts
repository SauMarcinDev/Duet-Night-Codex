import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const trottersTrotTrot: LevelableNode = {
	id: 510101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Songlu01",
	video: "Video_Songlu_Skill01.mp4",
	name: "skills.510101.name",
	description: "skills.510101.description",
	descriptionSections: [
		{
			title: "skills.5101.term_Skill01",
			description: "skills.5101.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.5101.section_skill01_01",
		},
		{
			label: SKILL_ATTR.PathDamage,
			values: { base: 14, incremental: 4 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 15, incremental: 4 },
			scalingWith: ["skillIntensity"],
			group: "skills.5101.section_skill01_01",
		},
		{
			label: SKILL_ATTR.GoalDamage,
			values: { base: 14, incremental: 4 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 15, incremental: 4 },
			scalingWith: ["skillIntensity"],
			group: "skills.5101.section_skill01_01",
		},
		{
			label: SKILL_ATTR.GoalDamageRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.5101.section_skill01_01",
		},
		{
			label: SKILL_ATTR.Heal,
			values: 1.6,
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: 30,
			scalingWith: ["skillIntensity"],
			group: "skills.5101.section_skill01_01",
		},
		{
			label: SKILL_ATTR.DmgUp,
			values: { base: 26, incremental: 7 },
			isPercentage: true,
			group: "skills.5101.section_skill01_01",
		},
		{
			label: SKILL_ATTR.DmgUpDuration,
			values: 6,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.5101.section_skill01_01",
		},
		{
			label: "skills.5101.SpCostDot",
			values: 6,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.5101.section_skill01_02",
		},
		{
			label: "skills.5101.GoalDamage",
			values: { base: 119, incremental: 27 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 125, incremental: 27 },
			scalingWith: ["skillIntensity"],
			group: "skills.5101.section_skill01_02",
		},
		{
			label: "skills.5101.GoalDamageRadius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.5101.section_skill01_02",
		},
	]
};

const tummyFullHandsFull: LevelableNode = {
	id: 510102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Songlu02_On",
	video: "Video_Songlu_Skill02.mp4",
	name: "skills.510102.name",
	description: "skills.510102.description",
	descriptionSections: [
		{
			title: "skills.5101.term_Skill02_Value",
			description: "skills.5101.term_exp_Skill02_Value",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 60,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.PathDamage,
			values: { base: 119, incremental: 27 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 125, incremental: 27 },
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.5101.AtkDamage1",
			values: { base: 126, incremental: 29 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 132, incremental: 29 },
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.5101.AtkDamage2",
			values: { base: 158, incremental: 35 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 156, incremental: 36 },
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.5101.FallAtkDamage",
			values: { base: 122, incremental: 28 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 128, incremental: 28 },
			scalingWith: ["skillIntensity"],
		},
	]
};

const chopChopCommisaries: LevelableNode = {
	id: 510103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Songlu03",
	name: "skills.510103.name",
	description: "skills.510103.description",
	attributes: [
		{
			label: SKILL_ATTR.DmgUpPerStack,
			values: { base: 3.7, incremental: 0.7 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.DmgdDownPerStack,
			values: { base: 0.65, incremental: 0.15 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.Duration,
			values: 18,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 510104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.510104.name",
	description: "skills.510104.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			value: 10,
			isPercentage: true,
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 510191,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.510191.name",
	description: "skills.510191.description",
	attributes: [
		{
			label: SKILL_ATTR.ResolveUp,
			value: 5,
			isPercentage: true,
		},
	]
};

export const SONGLU: Character = {
	id: 5101,
	internalName: "Songlu",
	name: "name",
	element: "Anemo",
		images: {
			icon: "T_Icon_Songlu",
			head: "T_Head_Songlu",
			splash: "T_Bust_Songlu",
			miniSplash: "T_Menu_Songlu",
			piece: "T_CharPiece_Songlu",
			walnut: "T_Walnut_Char_Songlu",
			miniNormal: "T_Normal_Mini_Songlu",
		},
		skins: [
			{ id: "01" },
		],
		roles: ["Support", "Healing", "HPScale"],
	bestPlayStyle: "CombatPartner",
	preferredMelee: "Polearm",
	preferredRanged: "Bow",
	baseStats: {
		atk: 12,
		hp: 185,
		shield: 150,
		def: 310,
		sanity: 120,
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
			combatSkill: trottersTrotTrot,
			statBoost1: SHARED_NODES.HP_20,
			statBoost2: SHARED_NODES.HP_30,
		},
		ultimateLine: {
			ultimateSkill: tummyFullHandsFull,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: chopChopCommisaries,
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
				{ value: 3, isPercentage: true },
				{ value: 10 },
				{ value: 300 },
			],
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
			values: [
				{ value: 45, isPercentage: true },
				{ value: 15 },
				{ value: 3 },
			],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "01-06",
		allegiance: "profile.allegiance",
		traits: ["Impression: Empathy", "Tamer", "Fortune Favour"],
	},
	recommendedAttr: ["HP", "Sanity", "SkillDuration", "SkillEfficiency"],
};
