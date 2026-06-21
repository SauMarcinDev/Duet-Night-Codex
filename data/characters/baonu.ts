import { SHARED_NODES } from "../shared/statBoosts";
import { Character, FORMULA as F, FORMULA_STAT, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const inTheNameOfPatience: LevelableNode = {
	id: 150101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Baonu01",
	video: "Video_Baonu_Skill01.mp4",
	name: "skills.150101.name",
	description: "skills.150101.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 15,
			scalingWith: ["skillEfficiency"]
		},
				{
					label: SKILL_ATTR.DMG,
						formula: [
							F.scaled({ base: 274, incremental: 60 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
							F.multiply(3),
							F.add({ base: 667, incremental: 148 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
					],
					scalingWith: ["skillIntensity"]
				},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
	]
};

const thatSIt: LevelableNode = {
	id: 150102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Baonu02_On",
	video: "Video_Baonu_Skill02.mp4",
	name: "skills.150102.name",
	description: "skills.150102.description",
	descriptionSections: [
		{
			title: "skills.1501.term_Buff01",
			description: "skills.1501.term_exp_Buff01",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			scalingWith: ["skillEfficiency"]
		},
		{
			label: SKILL_ATTR.SkillDamage,
			values: { base: 481, incremental: 106 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.SkillDamageRadius,
			values: 10,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: SKILL_ATTR.ComboDamage1,
			values: { base: 346, incremental: 39 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "weapon.150101.name"
		},
		{
			label: SKILL_ATTR.ComboDamage2,
			values: { base: 409, incremental: 45 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "weapon.150101.name"
		},
				{
					label: SKILL_ATTR.ComboDamage3,
						formula: [
							F.scaled({ base: 200, incremental: 23 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
							F.multiply(2),
					],
					scalingWith: ["skillIntensity"],
					group: "weapon.150101.name"
				},
				{
					label: SKILL_ATTR.ComboDamage4,
						formula: [
							F.scaled({ base: 189, incremental: 21 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
							F.add({ base: 566, incremental: 63 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
					],
					scalingWith: ["skillIntensity"],
					group: "weapon.150101.name"
			},
		{
			label: SKILL_ATTR.ComboDamageRadius,
			values: 3,
			suffix: "Meter",
			group: "weapon.150101.name"
		},
		{
			label: SKILL_ATTR.FallAttackDemage,
			values: 51,
			isPercentage: true,
			group: "weapon.150101.name"
		},
		{
			label: SKILL_ATTR.SlideAttackDemage,
			values: 73,
			isPercentage: true,
			group: "weapon.150101.name"
		},
		{
			label: SKILL_ATTR.HeavyAttackDemage,
			values: { base: 848, incremental: 95 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "weapon.150101.name"
		},
				{
					label: "skills.1501.FullHeavyAttackDmg",
						formula: [
							F.scaled({ base: 179, incremental: 20 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
							F.add({ base: 848, incremental: 95 }, { isPercentage: true, basedOn: FORMULA_STAT.ATK }),
					],
					scalingWith: ["skillIntensity"],
					group: "weapon.150101.name"
				},
				{
					label: SKILL_ATTR.HeavyAttackRange,
						formula: [
							F.value(6, { suffix: "Meter" }),
							F.multiply(F.value(6, { suffix: "Meter" })),
						],
					group: "weapon.150101.name"
				},
		{
			label: "skills.1501.HeavyAttackSp",
			values: 25,
			scalingWith: ["skillEfficiency"],
			group: "weapon.150101.name"
		},
		{
			label: "skills.1501.HeavyAttackLoopSp",
			values: 15,
			scalingWith: ["skillEfficiency"],
			group: "weapon.150101.name"
		},
		{
			label: "skills.1501.HeavyAttackCombo",
			values: 10,
			group: "weapon.150101.name"
		},
		{
			label: "skills.1501.DmgdDown",
			values: 30,
			isPercentage: true,
			group: "weapon.150101.name"
		},
	]
};

const hmph: LevelableNode = {
	id: 150103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Baonu03",
	name: "skills.150103.name",
	description: "skills.150103.description",
	attributes: [
		{
			label: SKILL_ATTR.DMG,
			values: { base: 204, incremental: 44 },
			isPercentage: true,
			scalingWith: ["skillIntensity"]
		},
		{
			label: SKILL_ATTR.DamageRadius,
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"]
		},
		{
			label: SKILL_ATTR.AtkRangeUp,
			values: 1.2,
			suffix: "skills.1501.PassiveLevel",
		},
		{
			label: SKILL_ATTR.TriggerProbUp,
			values: { base: 14, incremental: 4 },
			isPercentage: true,
			suffix: "skills.1501.PassiveLevel",
		},
		{
			label: "skills.1501.PassiveTime",
			values: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 150104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.150104.name",
	description: "skills.150104.description",
	attributes: [
		{
			label: "skills.1501.ExtraTime",
			value: 12,
			suffix: "Second",
			scalingWith: ["skillDuration"]
		}
	]
};

const teamBuffNode: StaticNode = {
	id: 150001,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.150001.name",
	description: "skills.150001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
		},
	]
};

export const BAONU: Character = {
	id: 1501,
	internalName: "Baonu",
	name: "name",
	element: "Lumino",
	images: {
		icon: "T_Icon_Baonu",
		head: "T_Head_Baonu",
		splash: "T_Bust_Baonu",
		miniSplash: "T_Menu_Baonu",
		piece: "T_CharPiece_Baonu",
		walnut: "T_Walnut_Char_Baonu",
		miniNormal: "T_Normal_Mini_Baonu",
	},
		roles: ["DPS", "Consonance", "WeaponDMG"],
		bestPlayStyle: "MainChar",
		preferredMelee: "Claymore",
		preferredRanged: "Shotgun",
		consonanceWeapon: {
			weaponId: 150101,
		},
		baseStats: {
			atk: 24,
			hp: 90,
		shield: 90,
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
			combatSkill: inTheNameOfPatience,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: thatSIt,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: hmph,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [
				{ value: 35, isPercentage: true },
				{ value: 15 },
			],
		},
		2: {
			description: "introns.iLvl2",
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [5],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [
				{ value: 30, isPercentage: true },
				{ value: 15 },
			],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "08-08",
		allegiance: "profile.allegiance",
		traits: ["Adventurer", "Impression: Empathy", "Impression: Empathy"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillDuration", "SkillEfficiency"],
};
