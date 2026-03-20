import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const voltRush: LevelableNode = {
	id: 410101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Lise01",
	video: "Video_Lise_Skill01.mp4",
	name: "skills.410101.name",
	description: "skills.410101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 388, incremental: 86 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.Damage_ConsumeSecondSp,
			values: { base: 650, incremental: 143 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.DmgUp,
			values: 90,
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.DmgUpDuration,
			values: 9,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const electroVortex: LevelableNode = {
	id: 410102,
	category: "Buff",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Lise02_On",
	video: "Video_Lise_Skill02.mp4",
	name: "skills.410102.name",
	description: "skills.410102.description",
	descriptionSections: [
		{
			title: "skills.4101.term_Skill02_01",
			description: "skills.4101.term_exp_Skill02_01"
		},
		{
			title: "skills.4101.term_Skill02_02",
			description: "skills.4101.term_exp_Skill02_02"
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			isPercentage: false,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 20,
			isPercentage: false,
			scalingWith: ["skillEfficiency", "skillDuration"]
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 413, incremental: 93 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: "skills.4101.Skill02AddSpeed",
			values: 25,
			isPercentage: true,
		},
		{
			label: "skills.4101.Skill02_Radius01",
			values: 50,
			suffix: "Meter",
			group: "skills.4101.section_skill02_01"
		},
		{
			label: "skills.4101.Skill02_Damage01",
			values: { base: 126, incremental: 29 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4101.section_skill02_01"
		},
		{
			label: "skills.4101.Skill02_Radius02",
			values: 20,
			suffix: "Meter",
			group: "skills.4101.section_skill02_02"
		},
		{
			label: "skills.4101.Skill02_Damage02",
			values: { base: 1243, incremental: 275 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.4101.section_skill02_02"
		},
		{
			label: "skills.4101.Skill02_BuffLastTime",
			values: 6,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.4101.section_skill02_02"
		},
	]
};

const tacticalPreservation: LevelableNode = {
	id: 410103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Lise03",
	name: "skills.410103.name",
	description: "skills.410103.description",
	attributes: [
		{
			label: "skills.4101.Passive_Per",
			values: { base: 37, incremental: 7 },
			isPercentage: true,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 410104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.410104.name",
	description: "skills.410104.description",
};

const teamBuffNode: StaticNode = {
	id: 410001,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.410001.name",
	description: "skills.410001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const LISE: Character = {
	id: 4101,
	internalName: "Lise",
	name: "name",
	element: "Electro",
	images: {
		icon: "T_Icon_Lise",
		head: "T_Head_Lise",
		splash: "T_Bust_Lise",
		miniSplash: "T_Menu_Lise",
		piece: "T_CharPiece_Lise",
		walnut: "T_Walnut_Char_Lise",
		miniNormal: "T_Normal_Mini_Lise",
	},
	roles: ["DPS", "SkillDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Katana",
	preferredRanged: "Machinegun",
	baseStats: {
		atk: 22,
		hp: 94,
		shield: 94,
		def: 276,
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
			combatSkill: voltRush,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: electroVortex,
			statBoost1: SHARED_NODES.SKILL_RANGE_12,
			statBoost2: SHARED_NODES.SKILL_RANGE_18,
		},
		passiveLine: {
			corePassive: tacticalPreservation,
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
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: 50,
			isPercentage: true,
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "19-08",
		allegiance: "profile.allegiance",
		traits: ["Adventurer", "Impression: Morality", "Rapt Attention"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillDuration", "SkillEfficiency"],
};
