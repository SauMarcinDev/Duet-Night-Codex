import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";


const deadlyBlossom: LevelableNode = {
	id: 310101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Linen01",
	video: "Video_Linen_Skill01.mp4", // Optional video demonstration URL
	name: "skills.310101.name",
	description: "skills.310101.description",
	descriptionSections: [
		{
			title: "skills.3101.term_Debuff",
			description: "skills.3101.term_exp_Debuff",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 12,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.DMG,
			values: { base: 196, incremental: 43 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 20,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.3101.WildFireTime",
			values: 8,
			suffix: "Second",
		},
		{
			label: "skills.3101.WildFireDamage",
			values: { base: 66, incremental: 14 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: "skills.3101.WildFireCountMax",
			values: 10,
			isPercentage: false,
		}
	],
};
const gunpowderReverly: LevelableNode = {
	id: 310102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Linen02_On",
	video: "Video_Linen_Skill02.mp4", // Optional video demonstration URL
	name: "skills.310102.name",
	description: "skills.310102.description",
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
			label: SKILL_ATTR.ShootingDamage,
			values: { base: 127, incremental: 14 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.MaxShootRange,
			values: 50,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: SKILL_ATTR.AtkSpeedUpPerStack,
			values: 3,
			isPercentage: true,
		},
	],
};
const tacticalRapidFire: LevelableNode = {
	id: 310103,
	category: "Passive",
	icon: "T_Skill_Linen03",
	name: "skills.310103.name",
	description: "skills.310103.description",
	attributes: [
		{
			label: "skills.3101.LastTime",
			values: 6,
			suffix: "Second",
			isPercentage: false,
			scalingWith: ["skillDuration"]
		},
		{
			label: SKILL_ATTR.DmgUpPerStack,
			values: { base: 5.1, incremental: 1.1 },
			isPercentage: true,
		},
	],
};
const theUnforgivable: StaticNode = {
	id: 310104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.310104.name",
	description: "skills.310104.description",
};
const hellforge: StaticNode = {
	id: 310003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.310003.name",
	description: "skills.310003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const LINEN: Character = {
	id: 3101,
	internalName: "Linen",
	name: "name",
	element: "Pyro",
	images: {
		icon: "T_Icon_Linen",
		head: "T_Head_Linen",
		splash: "T_Bust_Linen",
		miniSplash: "T_Menu_Linen",
		piece: "T_CharPiece_Linen",
		walnut: "T_Walnut_Char_Linen",
		miniNormal: "T_Normal_Mini_Linen",
	},
		roles: ["DPS", "Consonance", "WeaponDMG"],
		bestPlayStyle: "MainChar",
		preferredMelee: "Claymore",
		preferredRanged: "Crossbow",
		consonanceWeapon: {
			weaponId: 310101,
		},
		baseStats: {
			atk: 23,
			hp: 105,
		shield: 105,
		def: 240,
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
			combatSkill: deadlyBlossom,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: gunpowderReverly,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: tacticalRapidFire,
			extraEffect: theUnforgivable,
			teamBuff: hellforge,
		}
	},
	introns: {
		iLvl1: {
			description: "introns.iLvl1",
			values: [35, 60],
			isPercentage: [true, false]
		},
		iLvl2: {
			description: "introns.iLvl2",
			values: 30,
			isPercentage: true,
		},
		iLvl3: {
			description: "introns.iLvl3",
		},
		iLvl4: {
			description: "introns.iLvl4",
			values: [70, 50],
			isPercentage: true
		},
		iLvl5: {
			description: "introns.iLvl5",
		},
		iLvl6: {
			description: "introns.iLvl6",
			values: 8
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "17-04",
		allegiance: "profile.allegiance",
		traits: ["Impression: Chaos", "Rapt Attention", "Adventurer"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillDuration", "SkillEfficiency"],
};
