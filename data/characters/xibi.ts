import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const divineConqueror: LevelableNode = {
	id: 430101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Xibi01",
	video: "Video_Xibi_Skill01.mp4",
	name: "skills.430101.name",
	description: "skills.430101.description",
	descriptionSections: [
		{
			title: "skills.4301.term_Skill01",
			description: "skills.4301.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.4301.Skill01Damage",
			values: { base: 29, incremental: 7 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 33, incremental: 8 },
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.4301.Skill01Radius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.4301.Skill01DamageSp",
			values: { base: 26, incremental: 5 },
			isPercentage: true,
			suffix: [SKILL_ATTR.MaxHp, " +"],
			extraValues: { base: 26, incremental: 6 },
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.4301.Skill01RadiusSp",
			values: 6,
			suffix: "Meter",
		},
		{
			label: "skills.4301.Skill02SecondEnergy",
			values: 20,
			isPercentage: false,
		},
	]
};

const stormcaller: LevelableNode = {
	id: 430102,
	category: "Summon",
	skillFlags: ["Summon", "AOE"],
	icon: "T_Skill_Xibi02",
	video: "Video_Xibi_Skill02.mp4",
	name: "skills.430102.name",
	description: "skills.430102.description",
	descriptionSections: [
		{
			title: "skills.4301.term_Skill02",
			description: "skills.4301.term_exp_Skill02",
		},
		{
			title: "skills.4301.term_Skill02Damage",
			description: "skills.4301.term_exp_Skill02Damage",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 50,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.4301.Skill02SecondEnergy",
			values: 100,
			isPercentage: false,
		},

		{
			label: "skills.4301.Skill02LastTime",
			values: 30,
			suffix: "Second",
			group: "skills.4301.section_skill02_01"
		},
		{
			label: "skills.4301.Skill02Radius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4301.section_skill02_01",
		},
		{
			label: "skills.4301.Skill02LinkDamage",
			values: { base: 2.5, incremental: 0.5 },
			isPercentage: true,
			suffix: "Max HP +",
			extraValues: { base: 6, incremental: 1 },
			scalingWith: ["skillIntensity"],
			group: "skills.4301.section_skill02_01"
		},
		{
			label: "skills.4301.Skill02LinkDamageSp",
			values: { base: 5.1, incremental: 1.1 },
			isPercentage: true,
			suffix: "Max HP +",
			extraValues: { base: 8, incremental: 3 },
			scalingWith: ["skillIntensity"],
			group: "skills.4301.section_skill02_01"
		},
		{
			label: "skills.4301.Skill02DamageRate",
			values: 10,
			isPercentage: true,
			group: "skills.4301.section_skill02_01"
		},

		{
			label: "skills.4301.Skill02ExploreDamage",
			values: { base: 26, incremental: 6 },
			isPercentage: true,
			suffix: "Max HP +",
			extraValues: { base: 59, incremental: 14 },
			scalingWith: ["skillIntensity"],
			group: "skills.4301.section_skill02_02"
		},
		{
			label: "skills.4301.Skill02ExploreRange",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.4301.section_skill02_02"
		},
	]
};

const mightOfThunder: LevelableNode = {
	id: 430103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Xibi03",
	name: "skills.430103.name",
	description: "skills.430103.description",
	attributes: [
		{
			label: "skills.4301.Skill03EnergyAdd",
			values: { base: 6, incremental: 1 },
			isPercentage: false,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 430104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.430104.name",
	description: "skills.430104.description",
	attributes: [
		{
			label: "skills.4301.Skill04Rate",
			value: 100,
			isPercentage: true,
			suffix: SKILL_ATTR.MeleeTriggerProb
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 410003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.430003.name",
	description: "skills.430003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const XIBI: Character = {
	id: 4301,
	internalName: "Xibi",
	name: "name",
	element: "Electro",
	images: {
		icon: "T_Icon_Xibi",
		head: "T_Head_Xibi",
		splash: "T_Bust_Xibi",
		miniSplash: "T_Menu_Xibi",
		piece: "T_CharPiece_Xibi",
		walnut: "T_Walnut_Char_Xibi",
		miniNormal: "T_Normal_Mini_Xibi",
	},
	roles: ["DPS", "SkillDMG", "HPScale"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Swordwhip",
	preferredRanged: "Pistol",
	baseStats: {
		atk: 13,
		hp: 185,
		shield: 120,
		def: 345,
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
			combatSkill: divineConqueror,
			statBoost1: SHARED_NODES.HP_20,
			statBoost2: SHARED_NODES.HP_30,
		},
		ultimateLine: {
			ultimateSkill: stormcaller,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: mightOfThunder,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [{ value: 2, isPercentage: true }],
		},
		2: {
			description: "introns.iLvl2",
			values: [
				{ value: 0.1, isPercentage: true },
				{ value: 0.01, isPercentage: true },
			],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [{ value: 20, isPercentage: true }],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "05-09",
		allegiance: "profile.allegiance",
		traits: ["Piscator", "Impression: Benefit", "Rapt Attention"],
	},
	recommendedAttr: ["HP", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
