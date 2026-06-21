import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const margieSTreasureShovel: LevelableNode = {
	id: 330101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Maer01",
	video: "Video_Maer_Skill01.mp4",
	name: "skills.330101.name",
	description: "skills.330101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.EffectRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 157, incremental: 34 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.StunDuration,
			values: 2,
			suffix: "Second",
		},
		{
			label: "skills.3301.Skill01Num",
			values: 6,
			isPercentage: false,
		},
	]
};

const margieSCombustibleBin: LevelableNode = {
	id: 330102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Maer02",
	video: "Video_Maer_Skill02.mp4",
	name: "skills.330102.name",
	description: "skills.330102.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 50,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.ExploreDamage,
			values: { base: 126, incremental: 28 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3301.Skill02DamageRadius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.3301.Skill02DamageExDamage",
			values: { base: 187, incremental: 41 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3301.Skill02DamageExRadius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.3301.Skill02DotDamage",
			values: { base: 49, incremental: 10 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3301.Skill02DotDamageRadius",
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.3301.Skill02Time",
			values: 10,
			suffix: "Second",
		},
		{
			label: SKILL_ATTR.BonusDmg,
			values: { base: 127, incremental: 27 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: "skills.3301.Skill02Damage2Radius",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
	]
};

const margieSRecyclingSack: LevelableNode = {
	id: 330103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Maer03",
	name: "skills.330103.name",
	description: "skills.330103.description",
	attributes: [
		{
			label: SKILL_ATTR.SkillIntenUpPerStack,
			values: { base: 2.4, incremental: 0.4 },
			isPercentage: true,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 330104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.330104.name",
	description: "skills.330104.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 45,
			isPercentage: true,
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 100001,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.100001.name",
	description: "skills.100001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const MAER: Character = {
	id: 3301,
	internalName: "Maer",
	name: "name",
	element: "Pyro",
	images: {
		icon: "T_Icon_Maer",
		head: "T_Head_Maer",
		splash: "T_Bust_Maer",
		miniSplash: "T_Menu_Maer",
		piece: "T_CharPiece_Maer",
		walnut: "T_Walnut_Char_Maer",
		miniNormal: "T_Normal_Mini_Maer",
	},
	roles: ["DPS", "SkillDMG", "CrowdControl"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Polearm",
	preferredRanged: "Shotgun",
	baseStats: {
		atk: 21,
		hp: 83,
		shield: 83,
		def: 264,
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
			combatSkill: margieSTreasureShovel,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: margieSCombustibleBin,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		passiveLine: {
			corePassive: margieSRecyclingSack,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [{ value: 30, isPercentage: true }],
		},
		2: {
			description: "introns.iLvl2",
			values: [{ value: 12, isPercentage: true }],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [20],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [
				{ value: 60, isPercentage: true },
				{ value: 5 },
			],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "20-09",
		allegiance: "profile.allegiance",
		traits: ["Gleaner", "Impression: Empathy", "Fortune Favour"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillEfficiency"],
};
