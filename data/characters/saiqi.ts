import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

const chrysalisDreamweave: LevelableNode = {
	id: 530101,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Saiqi01_1",
	video: "Video_Saiqi_Skill01.mp4",
	name: "skills.530101.name",
	description: "skills.530101.description",
	descriptionSections: [
		{
			title: "skills.5301.term_Summon",
			description: "skills.5301.term_exp_Summon",
		},
		{
			title: "skills.5301.term_Skill01",
			description: "skills.5301.term_exp_Skill01",
		},
		{
			title: "skills.5301.term_Skill01Mark",
			description: "skills.5301.term_exp_Skill01Mark",
		},
	],
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.5301.section_skill01_01",
		},
		{
			label: "skills.5301.SummonedSlow",
			values: 20,
			isPercentage: true,
			group: "skills.5301.section_skill01_01"
		},
		{
			label: "skills.5301.SummonedDamage",
			values: { base: 68.1, incremental: 15.1 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.5301.section_skill01_01",
		},
		{
			label: "skills.5301.Skill01Range",
			values: 6,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			group: "skills.5301.section_skill01_01",
		},
		{
			label: SKILL_ATTR.SpCost,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			group: "skills.5301.section_skill01_02",
		},
		{
			label: "skills.5301.Skill01Damage",
			values: { base: 42.4, incremental: 9.4 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.5301.section_skill01_02",
		},
		{
			label: "skills.5301.Skill01Damage2",
			values: { base: 12.7, incremental: 2.7 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			group: "skills.5301.section_skill01_02",
		},
		{
			label: "skills.5301.Skill01Sustain",
			values: 10,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			group: "skills.5301.section_skill01_02",
		},
	]
};

const fluorescentEclosion: LevelableNode = {
	id: 530102,
	category: "DMG",
	skillFlags: ["HighDamage", "AOE"],
	icon: "T_Skill_Saiqi02_On",
	video: "Video_Saiqi_Skill02.mp4",
	name: "skills.530102.name",
	description: "skills.530102.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 10,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
		},
		{
			label: SKILL_ATTR.SpPerSecond,
			values: 30,
			isPercentage: false,
			scalingWith: ["skillEfficiency", "skillDuration"],
		},
		{
			label: SKILL_ATTR.ShootingDamage,
			values: { base: 66.4, incremental: 7.4 },
			isPercentage: true,
			scalingWith: ["skillIntensity"],
		},
		{
			label: SKILL_ATTR.ShootingDamageRadius,
			values: 3,
			suffix: "Meter",
			scalingWith: ["skillRange"],
		},
		{
			label: "skills.5301.ExtraHpConsume",
			values: 5,
			isPercentage: true,
			suffix: "Max HP",
		},
		{
			label: "skills.5301.ExtraConvertRate",
			values: 150,
			isPercentage: true,
		},
	]
};

const amberlight: LevelableNode = {
	id: 530103,
	category: "Passive",
	skillFlags: ["Buff", "Utility"],
	icon: "T_Skill_Saiqi03",
	name: "skills.530103.name",
	description: "skills.530103.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			values: { base: 7.9, incremental: 1.9 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.SkillDmgUp,
			values: { base: 7.9, incremental: 1.9 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.ResolveUp,
			values: { base: 3.7, incremental: 0.7 },
			isPercentage: true,
		},
		{
			label: SKILL_ATTR.Duration,
			values: 10,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
		{
			label: SKILL_ATTR.DmgUpPerBuff,
			values: { base: 1.2, incremental: 0.2 },
			isPercentage: true,
		},
	]
};

const extraEffectNode: StaticNode = {
	id: 530104,
	category: "ExtraPassive",
	icon: "ExtraPassiveIcon",
	name: "skills.530104.name",
	description: "skills.530104.description",
	attributes: [
		{
			label: SKILL_ATTR.Duration,
			value: 30,
			suffix: "Second",
			scalingWith: ["skillDuration"],
		},
	]
};

const teamBuffNode: StaticNode = {
	id: 510003,
	category: "TeamBuff",
	icon: "TeamBuffIcon",
	name: "skills.510003.name",
	description: "skills.510003.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 50,
			isPercentage: true,
		},
	]
};

export const SAIQI: Character = {
	id: 5301,
	internalName: "Saiqi",
	name: "name",
	element: "Anemo",
		images: {
			icon: "T_Icon_Saiqi",
			head: "T_Head_Saiqi",
			splash: "T_Bust_Saiqi",
			miniSplash: "T_Menu_Saiqi",
			piece: "T_CharPiece_Saiqi",
			walnut: "T_Walnut_Char_Saiqi",
			miniNormal: "T_Normal_Mini_Saiqi",
		},
		skins: [
			{ id: "01" },
		],
			roles: ["DPS", "Consonance", "WeaponDMG", "SkillDMG"],
		bestPlayStyle: "MainChar",
		preferredMelee: "Polearm",
		preferredRanged: "Machinegun",
		consonanceWeapon: {
			weaponId: 530101,
		},
		baseStats: {
			atk: 28,
			hp: 70,
		shield: 140,
		def: 252,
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
			combatSkill: chrysalisDreamweave,
			statBoost1: SHARED_NODES.RESOLVE_2,
			statBoost2: SHARED_NODES.RESOLVE_3,
		},
		ultimateLine: {
			ultimateSkill: fluorescentEclosion,
			statBoost1: SHARED_NODES.SKILL_INTENSITY_8,
			statBoost2: SHARED_NODES.SKILL_INTENSITY_12,
		},
		passiveLine: {
			corePassive: amberlight,
			extraEffect: extraEffectNode,
			teamBuff: teamBuffNode,
		}
	},
	introns: {
		1: {
			description: "introns.iLvl1",
			values: [
				{ value: 10, isPercentage: true },
				{ value: 35, isPercentage: true },
				{ value: 12 },
			],
		},
		2: {
			description: "introns.iLvl2",
			values: [
				{ value: 5 },
				{ value: 35, isPercentage: true },
			],
		},
		3: {
			description: "introns.iLvl3",
		},
		4: {
			description: "introns.iLvl4",
			values: [{ value: 25, isPercentage: true }],
		},
		5: {
			description: "introns.iLvl5",
		},
		6: {
			description: "introns.iLvl6",
			values: [{ value: 50, isPercentage: true }],
		},
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "22-06",
		allegiance: "profile.allegiance",
		traits: ["Impression: Empathy", "Impression: Empathy", "Gleaner"],
	},
	recommendedAttr: ["ATK", "SkillIntensity", "SkillRange", "SkillEfficiency", "Resolve"],
};
