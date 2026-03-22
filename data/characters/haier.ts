import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR, SKILL_FORMULA, SKILL_FORMULA_OPERATOR, SKILL_FORMULA_STAT } from "@/types";

const ragingInferno: LevelableNode = {
	id: 320101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Haier01",
	video: "Video_Haier_Skill01.mp4",
	name: "skills.320101.name",
	description: "skills.320101.description",
	descriptionSections: [
		{
			title: "skills.3201.term_Skill01",
			description: "skills.3201.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 75,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.Duration,
			values: 15,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.3201.section_skill01_01",
		},
				{
					label: "skills.3201.Skill01Dot",
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 24, incremental: 4 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.MaxHp },
					],
					scalingWith: ["skillIntensity"],
					group: "skills.3201.section_skill01_01",
				},
		{
			label: "skills.3201.Skill01DotRadius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.3201.section_skill01_01",
		},
		{
			label: "skills.3201.Skill01Sustain",
			values: 1,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.3201.section_skill01_01",
		},
				{
					label: "skills.3201.Skill01Damage",
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 36, incremental: 9 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.MaxHp },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 128, incremental: 27 } },
					],
					scalingWith: ["skillIntensity"],
					group: "skills.3201.section_skill01_02",
				},
		{
			label: "skills.3201.Skill01DamageRadius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.3201.section_skill01_02",
		},
	]
};

const cageOfDespair: LevelableNode = {
	id: 320102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Haier02",
	video: "Video_Haier_Skill02.mp4",
	name: "skills.320102.name",
	description: "skills.320102.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 50,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
				{
					label: SKILL_ATTR.DMG,
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 67, incremental: 15 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.MaxHp },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 110, incremental: 23 } },
					],
					scalingWith: ["skillIntensity"],
				},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.TauntDuration,
			values: 5,
			suffix: "Second",
		},
	]
};

const retributiveResolve: LevelableNode = {
	id: 320103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Haier03",
	name: "skills.320103.name",
	description: "skills.320103.description",
	attributes: [
		{
			label: SKILL_ATTR.MaxHpUp,
			values: { base: 39, incremental: 9 },
			isPercentage: true,
		},
				{
					label: SKILL_ATTR.HPRecovPerSecond,
					formula: [
						{ kind: SKILL_FORMULA.Value, value: 0.3, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.MaxHp },
					],
				},
	]
};

const extraEffectNode: StaticNode = {
	id: 320104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.320104.name",
	description: "skills.320104.description",
	attributes: [
		{
			label: SKILL_ATTR.DmgUp,
			value: 50,
			isPercentage: true,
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

export const HAIER: Character = {
	id: 3201,
	internalName: "Haier",
	name: "name",
	element: "Pyro",
	images: {
		icon: "T_Icon_Haier",
		head: "T_Head_Haier",
		splash: "T_Bust_Haier",
		miniSplash: "T_Menu_Haier",
		piece: "T_CharPiece_Haier",
		walnut: "T_Walnut_Char_Haier",
		miniNormal: "T_Normal_Mini_Haier",
	},
	roles: ["DPS", "SkillDMG", "HPScale"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Claymore",
	preferredRanged: "Cannon",
	baseStats: {
		atk: 15,
		hp: 183,
		shield: 0,
		def: 345,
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
			combatSkill: ragingInferno,
			statBoost1: SHARED_NODES.HP_20,
			statBoost2: SHARED_NODES.HP_30,
		},
		ultimateLine: {
			ultimateSkill: cageOfDespair,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: retributiveResolve,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: 30,
			isPercentage: true
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: 0.4,
			isPercentage: true
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: [5]
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "08-18",
		allegiance: "profile.allegiance",
		traits: ["Geologist", "Impression: Morality", "Rapt Attention"],
	},
	recommendedAttr: ["HP", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
