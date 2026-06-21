import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const faintlight: LevelableNode = {
	id: 110101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Heitao01",
	video: "Video_Heitao_Skill01.mp4",
	name: "skills.110101.name",
	description: "skills.110101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 347, incremental: 77 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
	]
};

const netherflames: LevelableNode = {
	id: 110102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Heitao02_On",
	video: "Video_Heitao_Skill02.mp4",
	name: "skills.110102.name",
	description: "skills.110102.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 30, // Acts like 31 but written is 26
			isPercentage: false,
			scalingWith: ["skillEfficiency", "skillDuration"],
		},
		{
			label: SKILL_ATTR.ComboDamage1,
			values: { base: 19, incremental: 2 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.ComboDamage2,
			values: { base: 20, incremental: 3 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.ComboDamage3,
			values: { base: 26, incremental: 3 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.ComboDamage4,
			values: { base: 35, incremental: 4 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.ComboDamage5,
			values: { base: 42, incremental: 4 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.ComboDamageRadius,
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: SKILL_ATTR.HeavyAttackDemage,
			values: 113,
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SlideAttackDemage,
			values: 51,
			isPercentage: true,
		},
		{
			label: "skills.1101.WaveDamage1",
			values: { base: 209, incremental: 23 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1101.WaveDamage2",
			values: { base: 259, incremental: 29 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1101.WaveDamage3",
			values: { base: 291, incremental: 33 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1101.WaveDamage4",
			values: { base: 400, incremental: 44 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1101.WaveDamage5",
			values: { base: 434, incremental: 48 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.SkillDamage,
			values: { base: 209, incremental: 23 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.1101.WaveWidth",
			values: 12,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
	]
};

const recuperation: LevelableNode = {
	id: 110103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Heitao03",
	name: "skills.110103.name",
	description: "skills.110103.description",
	attributes: [
		{
			label: SKILL_ATTR.SpRecovery,
			values: 2,
			isPercentage: false,
		},
		{
			label: SKILL_ATTR.TriggerProb,
			values: { base: 17, incremental: 3 },
			isPercentage: true,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 110104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.110104.name",
	description: "skills.110104.description",
};

const teamBuffNode: StaticNode = {
	id: 110001,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.110001.name",
	description: "skills.110001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const HEITAO: Character = {
	id: 1101,
	internalName: "Heitao",
	name: "name",
	element: "Umbro",
	images: {
		icon: "T_Icon_Heitao",
		head: "T_Head_Heitao",
		splash: "T_Bust_Heitao",
		miniSplash: "T_Menu_Heitao",
		piece: "T_CharPiece_Heitao",
		walnut: "T_Walnut_Char_Heitao",
		miniNormal: "T_Normal_Mini_Heitao",
	},
		roles: ["DPS", "Consonance", "WeaponDMG"],
		bestPlayStyle: "MainChar",
		preferredMelee: "Sword",
		preferredRanged: "Crossbow",
		consonanceWeapon: {
			weaponId: 110101,
		},
		baseStats: {
			atk: 20,
			hp: 100,
		shield: 100,
		def: 300,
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
			combatSkill: faintlight,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: netherflames,
			statBoost1: SHARED_NODES.SKILL_EFFICIENCY_5,
			statBoost2: SHARED_NODES.SKILL_EFFICIENCY_7_5,
		},
		passiveLine: {
			corePassive: recuperation,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [
				{ value: 8, isPercentage: true },
				{ value: 12 },
			],
		},
		2: {
			description: "introns.iLvl2",
			values: [{ value: 30, isPercentage: true }],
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
			values: [{ value: 25, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "01-01",
		allegiance: "profile.allegiance",
		traits: ["Adventurer", "Impression: Morality", "Rapt Attention"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
