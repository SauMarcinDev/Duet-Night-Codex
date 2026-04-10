import { SHARED_NODES } from "../shared/statBoosts";
import { Character, FORMULA as F, FORMULA_STAT, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const burgundyFlurry: LevelableNode = {
	id: 320201,
	category: "DMG",
	skillFlags: ["AOE", "Buff"],
	icon: "T_Skill_Kami01",
	video: "Video_Kami_Skill01.mp4",
	name: "skills.320201.name",
	description: "skills.320201.description",
	descriptionSections: [
		{
			title: "skills.3202.term_Skill01",
			description: "skills.3202.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: "skills.3202.Skill01CostSp01",
			values: 10,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.3202.Skill01Damage01",
			values: { base: 167, incremental: 37 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.3202.Skill01DamageRadius01",
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.3202.Skill01Buff01",
			values: { base: 4.2, incremental: 0.2 },
			isPercentage: true,
		},
		{
			label: "skills.3202.Skill01Buff02",
			values: { base: 26.5, incremental: 1.5 },
			isPercentage: true,
		},
	]
};

const claretWaltz: LevelableNode = {
	id: 320202,
	category: "Summon",
	skillFlags: ["Summon", "Buff"],
	icon: "T_Skill_Kami02",
	video: "Video_Kami_Skill02.mp4",
	name: "skills.320202.name",
	description: "skills.320202.description",
	descriptionSections: [
		{
			title: "skills.3202.term_Skill02",
			description: "skills.3202.term_exp_Skill02",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 100,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.3202.Skill02Damage01",
			values: { base: 27, incremental: 5 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.3202.Skill02LastTime",
			values: 20,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.3202.Skill02Speed",
			values: 20,
			suffix: [SKILL_ATTR.Meter, "/", SKILL_ATTR.Second],
		},
	]
};

const bloodUponWine: LevelableNode = {
	id: 320203,
	category: "Passive",
	skillFlags: ["Debuff", "Utility"],
	icon: "T_Skill_Kami03",
	name: "skills.320203.name",
	description: "skills.320203.description",
	descriptionSections: [
		{
			title: "skills.3202.term_Passive01",
			description: "skills.3202.term_exp_Passive01",
		},
	],
	attributes: [
		{
			label: "skills.3202.Passive01Damage01",
			formula: [
				F.scaled({ base: 24, incremental: 6 }, { isPercentage: true }),
				F.multiply(F.text("attributes.RangedMultiShoot")),
			],
			scalingWith: ["skillIntensity"],
		},
	]
};

const bloodBeneathWine: StaticNode = {
	id: 320204,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.320204.name",
	description: "skills.320204.description",
	attributes: [
		{
			label: SKILL_ATTR.SpRecovery,
			value: 5,
		},
	]
};

const tipsyRefrain: StaticNode = {
	id: 320291,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.320291.name",
	description: "skills.320291.description",
	attributes: [
		{
			label: SKILL_ATTR.MoraleUp,
			value: 15,
			isPercentage: true,
		},
	]
};

export const KAMI: Character = {
	id: 3202,
	internalName: "Kami",
	name: "name",
	element: "Pyro",
	released: false,
	releaseDate: "05/05/2026",
	images: {
		icon: "T_Icon_Kami",
		head: "T_Head_Kami",
		splash: "T_Bust_Kami",
		miniSplash: "T_Menu_Kami",
		piece: "T_CharPiece_Kami",
		walnut: "T_Walnut_Char_Kami",
		miniNormal: "T_Normal_Mini_Kami",
	},
	roles: ["DPS", "Support", "SkillDMG"],
	bestPlayStyle: "Any",
	preferredMelee: "Swordwhip",
	preferredRanged: "Machinegun",
	baseStats: {
		atk: 25,
		hp: 120,
		shield: 120,
		def: 330,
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
			combatSkill: burgundyFlurry,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: claretWaltz,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: bloodUponWine,
			extraEffect: bloodBeneathWine,
			teamBuff: tipsyRefrain,
		},
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [{ value: 30, isPercentage: true }],
		},
		2: {
			description: "introns.iLvl2",
			values: [
				{ value: 15, isPercentage: true },
				{ value: 55, isPercentage: true },
			],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [
				{ value: 30, isPercentage: true },
				{ value: 25, suffix: [SKILL_ATTR.Meter, "/", SKILL_ATTR.Second] },
			],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 45, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "21-11",
		allegiance: "profile.allegiance",
		traits: ["Impression: Benefit", "Impression: Benefit", "Astute Mind"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillEfficiency"],
};
