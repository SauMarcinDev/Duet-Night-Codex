import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR, SKILL_FORMULA, SKILL_FORMULA_OPERATOR } from "@/types";

const onAWarmAfternoon: LevelableNode = {
	id: 180101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Feina01",
	video: "Video_Feina_Skill01.mp4",
	name: "skills.180101.name",
	description: "skills.180101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 15,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 45, incremental: 9 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.1801.Skill01Damage",
			values: { base: 59, incremental: 14 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.SlowDuration,
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const letTheTeaPartyBegin: LevelableNode = {
	id: 180102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Feina02_On",
	video: "Video_Feina_Skill02.mp4",
	name: "skills.180102.name",
	description: "skills.180102.description",
	descriptionSections: [
		{
			title: "skills.1801.term_Skill02",
			description: "skills.1801.term_exp_Skill02",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 12,
			scalingWith: ["skillEfficiency", "skillDuration"],
		},
		{
			label: "skills.1801.Skill02Radius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.DotDamage,
			values: { base: 349, incremental: 79 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.BonusDmg,
			values: { base: 5.1, incremental: 1.1 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.BonusDmgTime,
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
	]
};

const badSorcerersHateSunlight: LevelableNode = {
	id: 180103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Feina03",
	name: "skills.180103.name",
	description: "skills.180103.description",
	descriptionSections: [
		{
			title: "skills.1801.term_Passive",
			description: "skills.1801.term_exp_Passive",
		},
	],
	attributes: [
		{
			label: "skills.1801.Passive",
			values: { base: 6, incremental: 1 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.DmgUpPerStack,
			values: { base: 0.37, incremental: 0.07 },
			isPercentage: true,
			scalingWith: ["skillDuration"],
			group: "skills.1801.term_Passive",
		},
		{
			label: SKILL_ATTR.Duration,
			values: 15,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.1801.term_Passive",
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 180104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.180104.name",
	description: "skills.180104.description",
	attributes: [
				{
					label: SKILL_ATTR.DmgUp,
					formula: [
						{ kind: SKILL_FORMULA.Value, value: 1, isPercentage: true },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Multiply },
						{ kind: SKILL_FORMULA.Text, value: "skills.1801.term_Passive" },
					],
				},
		{
			label: SKILL_ATTR.Duration,
			value: 12,
			scalingWith: ["skillDuration"],
			suffix: "Second",
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 180191,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.180191.name",
	description: "skills.180191.description",
	attributes: [
		{
			label: SKILL_ATTR.DmgUpWeapon,
			value: 10,
			isPercentage: true,
		},
	]
};

export const FEINA: Character = {
	id: 1801,
	internalName: "Feina",
	name: "name",
	element: "Lumino",
	images: {
		icon: "T_Icon_Feina",
		head: "T_Head_Feina",
		splash: "T_Bust_Feina",
		miniSplash: "T_Menu_Feina",
		piece: "T_CharPiece_Feina",
		walnut: "T_Walnut_Char_Feina",
		miniNormal: "T_Normal_Mini_Feina",
	},
	roles: ["Support"],
	bestPlayStyle: "CombatPartner",
	preferredMelee: "Sword",
	preferredRanged: "Machinegun",
	baseStats: {
		atk: 22,
		hp: 105,
		shield: 105,
		def: 315,
		sanity: 160,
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
			combatSkill: onAWarmAfternoon,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		ultimateLine: {
			ultimateSkill: letTheTeaPartyBegin,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: badSorcerersHateSunlight,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: 6,
			isPercentage: true
		},
		iLvl2: {
			description: "introns.iLvl2",
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: [2, 1],
			isPercentage: true
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: 24,
			isPercentage: true
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "02-04",
		allegiance: "profile.allegiance",
		traits: ["Impression: Empathy", "Fortune Favour", "Tamer"],
	},
	recommendedAttr: ["Sanity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
