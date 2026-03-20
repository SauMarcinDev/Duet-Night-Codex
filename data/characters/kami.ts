import { SHARED_NODES } from "../shared/statBoosts";
import { Character, LevelableNode, StaticNode, SKILL_ATTR } from "@/types";

// Auto-generated draft from datamined snippets.
// TODO: review labels/order/scaling and fill metadata.

const skill_320201: LevelableNode = {
	id: 320201,
	category: "DMG",
	icon: "T_Skill_Haier01",
	name: "skills.320201.name",
	description: "skills.320201.description",
	attributes: [
		{
			label: "skills.3202.Skill01CostSp01",
			values: 1,
			isPercentage: false,
			// source: SKILL_DESC_3202Skill01CostSp01 | $#SkillNode[320212].CostSp$
		},
		{
			label: "SKILL_DESC_3103Skill01Damage01",
			values: 100,
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			// source: SKILL_DESC_3103Skill01Damage01 | $#SkillEffects[320215].TaskEffects[1].Rate*100$%
		},
		{
			label: "SKILL_DESC_3103Skill01DamageRadius01",
			values: 3,
			isPercentage: false,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			// source: SKILL_DESC_3103Skill01DamageRadius01 | $#TargetFilter[#SkillEffects[320215].TargetFilter].LuaFilterParaments.Radius/100$$GText("SKILL_DESC_Meter")$
		},
		{
			label: "skills.3202.Skill01Buff01",
			values: 6,
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			// source: SKILL_DESC_3202Skill01Buff01 | $#Buff[320203].AddAttrs[1].Rate*100$%
		},
		{
			label: "skills.3202.Skill01Buff02",
			values: 40,
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			// source: SKILL_DESC_3202Skill01Buff02 | $#PassiveEffect[320201].Vars.AddSpeedRate*100$%
		},
	]
};

const skill_320202: LevelableNode = {
	id: 320202,
	category: "DMG",
	icon: "T_Skill_Haier02",
	name: "skills.320202.name",
	description: "skills.320202.description",
	attributes: [
		{
			label: SKILL_ATTR.SpCost,
			values: 40,
			isPercentage: false,
			scalingWith: ["skillEfficiency"],
			// source: SKILL_DESC_SpCost | $#SkillNode[320221].CostSp$
		},
		{
			label: "skills.3202.Skill02Damage01",
			values: 15,
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			// source: SKILL_DESC_3202Skill02Damage01 | $#SkillEffects[320236].TaskEffects[1].Rate*100$%
		},
		{
			label: "skills.3202.Skill02LastTime",
			values: 20,
			isPercentage: false,
			suffix: "Second",
			scalingWith: ["skillDuration"],
			// source: SKILL_DESC_3202Skill02LastTime | $#SkillCreature[320202].TimeLife$$GText("SKILL_DESC_Second")$
		},
		{
			label: "skills.3202.Skill02Speed",
			values: 20,
			isPercentage: false,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			// source: SKILL_DESC_3202Skill02Speed | $#SkillCreature[320202].Vars.OffsetSpeed/100$$GText("SKILL_DESC_Meter")$/$GText("SKILL_DESC_Second")$
		},
		{
			label: "skills.3202.Skill02Distance",
			values: 37,
			extraValues: 43,
			isPercentage: false,
			suffix: "Meter",
			scalingWith: ["skillRange"],
			// source: SKILL_DESC_3202Skill02Distance | $#SkillCreature[320202].Vars.FlyDistanceMin/100$-$#SkillCreature[320202].Vars.FlyDistanceMax/100$$GText("SKILL_DESC_Meter")$
		},
	]
};

const skill_320203: LevelableNode = {
	id: 320203,
	category: "Passive",
	icon: "T_Skill_Passive",
	name: "skills.320203.name",
	description: "skills.320203.description",
	attributes: [
		{
			label: "skills.3202.Passive01Damage01",
			values: 10,
			isPercentage: true,
			scalingWith: ["skillIntensity"],
			// source: SKILL_DESC_3202Passive01Damage01 | $#PassiveEffect[320201].Vars.Passive01DamageRate*100$%
		},
	]
};

const skill_320204: StaticNode = {
	id: 320204,
	category: "ExtraPassive",
	icon: "Skill_ExtraPassive",
	name: "skills.320204.name",
	description: "skills.320204.description",
	attributes: [
		{
			label: SKILL_ATTR.SpRecovery,
			value: 4,
			isPercentage: false,
			// source: SKILL_DESC_SpIncrease | $#SkillEffects[320241].TaskEffects[1].SpChange$
		},
	]
};

const skill_310001: StaticNode = {
	id: 310001,
	category: "TeamBuff",
	icon: "Skill_PhantomPassive",
	name: "skills.310001.name",
	description: "skills.310001.description",
	attributes: [
		{
			label: SKILL_ATTR.AtkUp,
			value: 40,
			isPercentage: true,
			// source: Skill_DESC_AtkUp | $#Buff[310002].AddAttrs[1].Rate*100$%
		},
	]
};

export const KAMI: Character = {
	id: 3202,
	internalName: "Kami",
	name: "name",
	element: "Pyro", // TODO
	released: false,
	images: {
		icon: "T_Icon_Kami",
		head: "T_Head_Kami",
		splash: "T_Bust_Kami",
		miniSplash: "T_Menu_Kami",
		piece: "T_CharPiece_Kami",
		walnut: "T_Walnut_Char_Kami",
		miniNormal: "T_Normal_Mini_Kami",
	},
	roles: ["DPS"], // TODO
	bestPlayStyle: "MainChar", // TODO
	preferredMelee: "Sword", // TODO
	preferredRanged: "Pistol", // TODO
	baseStats: {
		atk: 0,
		hp: 0,
		shield: 0,
		def: 0,
		sanity: 0,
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
			combatSkill: skill_320201,
			statBoost1: SHARED_NODES.ATK_20,
			statBoost2: SHARED_NODES.ATK_30,
		},
		ultimateLine: {
			ultimateSkill: skill_320202,
			statBoost1: SHARED_NODES.SKILL_DURATION_6,
			statBoost2: SHARED_NODES.SKILL_DURATION_9,
		},
		passiveLine: {
			corePassive: skill_320203,
			extraEffect: skill_320204,
			teamBuff: skill_310001,
		},
	},
	introns: {
		iLvl1: { description: "introns.iLvl1" },
		iLvl2: { description: "introns.iLvl2" },
		iLvl3: { description: "introns.iLvl3" },
		iLvl4: { description: "introns.iLvl4" },
		iLvl5: { description: "introns.iLvl5" },
		iLvl6: { description: "introns.iLvl6" },
	},
	profileStats: {
		gender: "Female",
		birthplace: "profile.birthplace",
		birthday: "01-01",
		allegiance: "profile.allegiance",
		traits: ["Impression: Benefit", "Impression: Benefit", "Astute Mind"],
	},
	recommendedAttr: ["ATK", "SkillIntensity"],
};
