import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";


const stealthyProwl: LevelableNode = {
	id: 510201,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Aote01",
	video: "Video_Aote_Skill01.mp4", // Optional video demonstration URL
	name: "skills.510201.name",
	description: "skills.510201.description",
	descriptionSections: [
		{
			title: "skills.5102.term_Skill01",
			description: "skills.5102.term_exp_Skill01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.5102.Skill01Buff",
			values: { base: 7, incremental: 1 },
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
	],
};
const predatorPounce: LevelableNode = {
	id: 510202,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Aote02",
	video: "Video_Aote_Skill02.mp4", // Optional video demonstration URL
	name: "skills.510202.name",
	description: "skills.510202.description",
	descriptionSections: [
		{
			title: "skills.5102.term_Skill02",
			description: "skills.5102.term_exp_Skill02",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 60,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: "skills.5102.Skill02Buff",
			values: 5,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.5102.Skill02BuffAdd",
			values: 2,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.5102.Skill02BuffAddMax",
			values: 50,
			suffix: "Second",
		},
		{
			label: "skills.5102.Skill02Hp",
			values: 10,
			isPercentage: true,
			suffix: " Max HP",
		},
		{
			label: SKILL_ATTR.AtkSpeedUp,
			values: { base: 18, incremental: 3 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.ResolveUp,
			values: { base: 9, incremental: 1 },
			isPercentage: true,
		},
	],
};
const fangForFang: LevelableNode = {
	id: 510203,
	category: "Passive",
	icon: "T_Skill_Aote03",
	name: "skills.510203.name",
	description: "skills.510203.description",
	descriptionSections: [
		{
			title: "skills.5102.term_Skill03",
			description: "skills.5102.term_exp_Skill03",
		},
	],
	attributes: [
		{
			label: "skills.5102.Skill03DmgUp",
			values: { base: 18, incremental: 4 },
			isPercentage: true,
		},
		{
			label: "skills.5102.Skill03DmgUpTime",
			values: 15,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: "skills.5102.Skill03Dmg",
			values: { base: 675, incremental: 149 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
	],
};
const ravenousGnaw: StaticNode = {
	id: 510204,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.510204.name",
	description: "skills.510204.description",
	attributes: [
		{
			label: SKILL_ATTR.TriggerProb,
			value: 20,
			isPercentage: true,
		},
	]
};
const mirthCarries: StaticNode = {
	id: 510001,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.510001.name",
	description: "skills.510001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const AOTE: Character = {
	id: 5102,
	internalName: "Aote",
	name: "name",
	element: "Anemo",
	images: {
		icon: "T_Icon_Aote",
		head: "T_Head_Aote",
		splash: "T_Bust_Aote",
		miniSplash: "T_Menu_Aote",
		piece: "T_CharPiece_Aote",
		walnut: "T_Walnut_Char_Aote",
		miniNormal: "T_Normal_Mini_Aote",
	},
	roles: ["DPS", "WeaponDMG"],
	bestPlayStyle: "MainChar",
	preferredMelee: "Dualblade",
	preferredRanged: "Crossbow",
	baseStats: {
		atk: 20,
		hp: 85,
		shield: 195,
		def: 285,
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
			combatSkill: stealthyProwl,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: predatorPounce,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: fangForFang,
			extraEffect: ravenousGnaw,
			teamBuff: mirthCarries,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: [60, 24],
			isPercentage: [true, false]
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: 50,
			isPercentage: true
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: 35,
			isPercentage: true
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: 20,
			isPercentage: true
		},
	},
	profileStats: {
		gender: "Male",
		birthplace: "profile.birthplace",
		birthday: "01-04",
		allegiance: "profile.allegiance",
		traits: ["Piscator", "Impression: Empathy", "Rapt Attention"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillDuration", "SkillEfficiency", "Resolve"],
};
