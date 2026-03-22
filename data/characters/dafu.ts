import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR, SKILL_FORMULA, SKILL_FORMULA_OPERATOR, SKILL_FORMULA_STAT } from "@/types";

const emeraldEffusion: LevelableNode = {
	id: 540101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Dafu01",
	video: "Video_Dafu_Skill01.mp4",
	name: "skills.540101.name",
	description: "skills.540101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 50,
			scalingWith: ["skillEfficiency"],
		},
				{
					label: SKILL_ATTR.HPRecovPerSecond,
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 0.24, incremental: 0.04 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.ATK },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.Value, value: 3 },
					],
					scalingWith: ["skillIntensity"],
				},
		{
			label: SKILL_ATTR.Duration,
			values: 15,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
		{
			label: SKILL_ATTR.EffectRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
	]
};

const repulsionSynthesis: LevelableNode = {
	id: 540102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Dafu02",
	video: "Video_Dafu_Skill02.mp4",
	name: "skills.540102.name",
	description: "skills.540102.description",
	descriptionSections: [
		{
			title: "skills.5401.term_Buff",
			description: "skills.5401.term_exp_Buff",
		},
		{
			title: "skills.5401.term_Debuff",
			description: "skills.5401.term_exp_Debuff",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 60,
			scalingWith: ["skillEfficiency"],
		},
				{
					label: SKILL_ATTR.Heal,
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 2.5, incremental: 0.5 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.ATK },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.Value, value: 35 },
					],
					scalingWith: ["skillIntensity"],
				},
		{
			label: "skills.5401.BuffSustain",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
		{
			label: SKILL_ATTR.BonusDmg,
			values: { base: 6.6, incremental: 1.6 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.EffectRadiusEnemy,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.5401.DebuffSustain",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
		{
			label: SKILL_ATTR.DotDamage,
			values: { base: 43, incremental: 10 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
			{
				label: SKILL_ATTR.AtkDown,
				values: 15,
				isPercentage: true,
			},
		{
			label: SKILL_ATTR.BoundDuration,
			values: 3,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const azothProjectile: LevelableNode = {
	id: 540103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Dafu03",
	name: "skills.540103.name",
	description: "skills.540103.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProbUp,
			values: { base: 37, incremental: 7 },
			isPercentage: true,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 540104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.540104.name",
	description: "skills.540104.description",
	attributes: [
		{
			label: SKILL_ATTR.EffectPercentage,
			value: 10,
			isPercentage: true,
			suffix: SKILL_ATTR.RangedTriggerProb,
		}
	]
};

const teamBuffNode: StaticNode = {
	id: 100009,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.100009.name",
	description: "skills.100009.description",
	attributes: [
		{
			label: SKILL_ATTR.CritUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const DAFU: Character = {
	id: 5401,
	internalName: "Dafu",
	name: "name",
	element: "Anemo",
	images: {
		icon: "T_Icon_Dafu",
		head: "T_Head_Dafu",
		splash: "T_Bust_Dafu",
		miniSplash: "T_Menu_Dafu",
		piece: "T_CharPiece_Dafu",
		walnut: "T_Walnut_Char_Dafu",
		miniNormal: "T_Normal_Mini_Dafu",
	},
	roles: ["Support", "CrowdControl", "Healing"],
	bestPlayStyle: "CombatPartner",
	preferredMelee: "Swordwhip",
	preferredRanged: "Machinegun",
	baseStats: {
		atk: 19,
		hp: 100,
		shield: 100,
		def: 285,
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
			combatSkill: emeraldEffusion,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: repulsionSynthesis,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		passiveLine: {
			corePassive: azothProjectile,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: 10,
			isPercentage: true
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: 3
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: 1
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: [7, 12, 3],
			isPercentage: [true, false]
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "08-05",
		allegiance: "profile.allegiance",
		traits: ["Geologist", "Impression: Wisdom", "Fortune Favour"],
	},
	recommendedAttr: ["Sanity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
