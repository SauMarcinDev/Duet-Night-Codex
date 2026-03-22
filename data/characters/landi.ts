import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR, SKILL_FORMULA, SKILL_FORMULA_OPERATOR, SKILL_FORMULA_STAT } from "@/types";

const legitimateSlackness: LevelableNode = {
	id: 420201,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Landi01_On",
	video: "Video_Landi_Skill01.mp4",
	name: "skills.420201.name",
	description: "skills.420201.description",
	descriptionSections: [
		{
			title: "skills.4202.term_Skill01",
			description: "skills.4202.term_exp_Skill01",
		},
		{
			title: "skills.4202.term_Skill01Buff",
			description: "skills.4202.term_exp_Skill01Buff",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 5,
			isPercentage: false,
			scalingWith: ["skillEfficiency", "skillDuration"]
		},
				{
					label: SKILL_ATTR.DMG,
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 42, incremental: 8 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.DEF },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 17, incremental: 5 } },
					],
					scalingWith: ["skillIntensity"]
				},
		{
			label: SKILL_ATTR.EffectRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.4202.Skill01DebuffRate",
			values: 15,
			isPercentage: true,
			group: "skills.4202.section_skill01_01"
		},
				{
					label: "skills.4202.Skill01DebuffDmg",
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 23, incremental: 6 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.DEF },
					],
					scalingWith: ["skillIntensity"],
					group: "skills.4202.section_skill01_01"
			},
	]
};

const specialGift: LevelableNode = {
	id: 420202,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Landi02",
	video: "Video_Landi_Skill02.mp4",
	name: "skills.420202.name",
	description: "skills.420202.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: "skills.4202.Skill02Sustain",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
		{
			label: SKILL_ATTR.ParalysisDuration,
			values: 2,
			suffix: "Second",
		},
		{
			label: SKILL_ATTR.EffectRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
				{
					label: "skills.4202.Skill02EsDamage",
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 119, incremental: 25 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.DEF },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 30, incremental: 7 } },
					],
					scalingWith: ["skillIntensity"],
					group: "skills.4202.section_skill02_01"
				},
				{
					label: "skills.4202.Skill02EsConvertRate",
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 0.37, incremental: 0.07 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.DEF },
						{ kind: SKILL_FORMULA.Operator, operator: SKILL_FORMULA_OPERATOR.Add },
						{ kind: SKILL_FORMULA.Value, value: 10 },
					],
					scalingWith: ["skillIntensity"],
					group: "skills.4202.section_skill02_01"
				},
	]
};

const cavalierComposure: LevelableNode = {
	id: 420203,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Landi03",
	name: "skills.420203.name",
	description: "skills.420203.description",
	attributes: [
				{
					label: SKILL_ATTR.DefUpPerStack,
					formula: [
						{ kind: SKILL_FORMULA.ScaledValue, value: { base: 0.37, incremental: 0.07 }, isPercentage: true },
						{ kind: SKILL_FORMULA.Text, value: " " },
						{ kind: SKILL_FORMULA.BasedOn, stat: SKILL_FORMULA_STAT.DEF },
					],
				},
		{
			label: SKILL_ATTR.DefUpLayerSup,
			values: 20,
			isPercentage: false,
		},
		{
			label: SKILL_ATTR.Duration,
			values: 10,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 420204,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.420204.name",
	description: "skills.420204.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			value: 20,
			scalingWith: ["skillEfficiency"],
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 100007,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.100007.name",
	description: "skills.100007.description",
	attributes: [
		{
			label: SKILL_ATTR.DefUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const LANDI: Character = {
	id: 4202,
	internalName: "Landi",
	name: "name",
	element: "Electro",
	images: {
		icon: "T_Icon_Landi",
		head: "T_Head_Landi",
		splash: "T_Bust_Landi",
		miniSplash: "T_Menu_Landi",
		piece: "T_CharPiece_Landi",
		walnut: "T_Walnut_Char_Landi",
		miniNormal: "T_Normal_Mini_Landi",
	},
	roles: ["Support", "Shielding", "DEFScale"],
	bestPlayStyle: "CombatPartner",
	preferredMelee: "Sword",
	preferredRanged: "Pistol",
	baseStats: {
		atk: 14,
		hp: 105,
		shield: 105,
		def: 510,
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
			combatSkill: legitimateSlackness,
			statBoost1: SHARED_NODES.DEF_20,
			statBoost2: SHARED_NODES.DEF_30,
		},
		ultimateLine: {
			ultimateSkill: specialGift,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: cavalierComposure,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: [50]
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
			values: [1200],
			isPercentage: true,
		},
	},
	profileStats: {
		gender: "Male",
		birthplace: "profile.birthplace",
		birthday: "14-03",
		allegiance: "profile.allegiance",
		traits: ["Adventurer", "Impression: Wisdom", "Keen Insight"],
	},
	recommendedAttr: ["DEF", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
