import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR, SKILL_FORMULA, SKILL_FORMULA_OPERATOR, SKILL_FORMULA_STAT } from "@/types";

const celestialRevelation: LevelableNode = {
	id: 410201,
	category: "DMG",
	skillFlags: ["HighDamage", "Shielding", "AOE"],
	icon: "T_Skill_Zhiliu01",
	video: "Video_Zhiliu_Skill01.mp4",
	name: "skills.410201.name",
	description: "skills.410201.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 15,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.4102.Skill01_Dmg01",
			values: { base: 210, incremental: 46 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill01_01",
		},
		{
			label: "skills.4102.Skill01_Range01",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill01_01",
		},
		{
			label: "skills.4102.Skill01_Dmg02",
			values: { base: 347, incremental: 77 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill01_02",
		},
		{
			label: "skills.4102.Skill01_Range02",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill01_02",
		},
		{
			label: "skills.4102.Skill01_Shield",
			values: 4,
			isPercentage: true,
			suffix: SKILL_ATTR.MaxEs,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill01_02",
		},
	]
};

const heavenEarthDivination: LevelableNode = {
	id: 410202,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE", "LongDuration"],
	icon: "T_Skill_Zhiliu02_1",
	video: "Video_Zhiliu_Skill02.mp4",
	name: "skills.410202.name",
	description: "skills.410202.description",
	descriptionSections: [
		{
			title: "skills.4102.term_Skill02_01",
			description: "skills.4102.term_exp_Skill02_01",
		},
		{
			title: "skills.4102.term_Skill02_02",
			description: "skills.4102.term_exp_Skill02_02",
		},
		{
			title: "skills.4102.term_Skill02_03",
			description: "skills.4102.term_exp_Skill02_03",
		},
	],
	attributes: [
		{
			label: "skills.4102.Skill02_Sp00",
			values: 20,
			scalingWith: ["skillEfficiency"],
			group: "skills.4102.section_skill02_00",
		},
		{
			label: "skills.4102.Skill02_Dmg00",
			values: { base: 502, incremental: 113 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill02_00",
		},
		{
			label: "skills.4102.Skill02_Range00",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill02_00",
		},

		{
			label: "skills.4102.Skill02_Sp01",
			values: 45,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.4102.section_skill02_01",
		},
		{
			label: "skills.4102.Skill02_Dmg01",
			values: { base: 1630, incremental: 362 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill02_01",
		},
		{
			label: "skills.4102.Skill02_Range01",
			formula: [
				{ kind: SKILL_FORMULA.Value, value: 12, suffix: "Meter" },
				{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Multiply },
				{ kind: SKILL_FORMULA.Value, value: 6, suffix: "Meter" },
			],
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill02_01",
		},

		{
			label: "skills.4102.Skill02_Sp02",
			values: 60,
			scalingWith: ["skillEfficiency"],
			group: "skills.4102.section_skill02_02",
		},
		{
			label: "skills.4102.Skill02_Dmg02",
			formula: [
				{ kind: SKILL_FORMULA.ScaledValue, value: { base: 473, incremental: 105 }, isPercentage: true },
				{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Multiply },
				{ kind: SKILL_FORMULA.Value, value: 3 },
				{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
				{ kind: SKILL_FORMULA.ScaledValue, value: { base: 1420, incremental: 315 }, isPercentage: true },
			],
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill02_02",
		},
		{
			label: "skills.4102.Skill02_Range02",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill02_02",
		},
		{
			label: "skills.4102.Skill02_Range03",
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill02_02"
		},
		{
			label: "skills.4102.Skill02_Sustain02",
			values: 24,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.4102.section_skill02_02",
		},
		{
			label: "skills.4102.Skill02_Dmg03",
			values: { base: 659, incremental: 145 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill02_02",
		},
		{
			label: "skills.4102.Skill02_Range04",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill02_02"
		},

		{
			label: "skills.4102.Skill02_Sp03",
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.4102.section_skill02_03",
		},
		{
			label: "skills.4102.Skill02_Dmg04",
			values: { base: 724, incremental: 162 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4102.section_skill02_03",
		},
		{
			label: "skills.4102.Skill02_Range05",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4102.section_skill02_03"
		},
		{
			label: "skills.4102.Skill02_Buff",
			values: { base: 27, incremental: 7 },
			isPercentage: true,
			group: "skills.4102.section_skill02_03",
		},
		{
			label: "skills.4102.Skill02_Sustain03",
			values: 24,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.4102.section_skill02_03",
		},
	]
};

const talismansCoalescence: LevelableNode = {
	id: 410203,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Zhiliu03",
	name: "skills.410203.name",
	description: "skills.410203.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			formula: [
				{ kind: SKILL_FORMULA.ScaledValue, value: { base: 14, incremental: 4 }, isPercentage: true },
				{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
				{ kind: SKILL_FORMULA.Value, value: 50, isPercentage: true },
				{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Multiply },
				{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.MeleeTriggerProb },
			],
		},
	]
};

const mutualGeneration: StaticNode = {
	id: 410204,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.410204.name",
	description: "skills.410204.description",
	attributes: [
		{
			label: SKILL_ATTR.MoralePerStack,
			value: 1.5,
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.Duration,
			value: 10,
			suffix: "Second",
			isPercentage: false,
		},
	]
};

const divineRetribution: StaticNode = {
	id: 410003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.410003.name",
	description: "skills.410003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const ZHILIU: Character = {
	id: 4102,
	internalName: "Zhiliu",
	name: "name",
	element: "Electro",
	released: true,
	releaseDate: "10/02/2026",
	images: {
		icon: "T_Icon_Zhiliu",
		head: "T_Head_Zhiliu",
		splash: "T_Bust_Zhiliu",
		miniSplash: "T_Menu_Zhiliu",
		piece: "T_CharPiece_Zhiliu",
		walnut: "T_Walnut_Char_Zhiliu",
		miniNormal: "T_Normal_Mini_Zhiliu",
	},
	roles: ["DPS", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Claymore",
	preferredRanged: "Crossbow",
	baseStats: {
		atk: 24,
		hp: 80,
		shield: 140,
		def: 252,
		sanity: 240,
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
			combatSkill: celestialRevelation,
			statBoost1: SHARED_NODES.MORALE_6,
			statBoost2: SHARED_NODES.MORALE_9,
		},
		ultimateLine: {
			ultimateSkill: heavenEarthDivination,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: talismansCoalescence,
			extraEffect: mutualGeneration,
			teamBuff: divineRetribution,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: 6
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: [16, 16],
			isPercentage: [true, false]

		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: 40,
			isPercentage: true,
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "19-12",
		allegiance: "profile.allegiance",
		traits: ["Impression: Wisdom", "Gleaner", "Astute Mind"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
