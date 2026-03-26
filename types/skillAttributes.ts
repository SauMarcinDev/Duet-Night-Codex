/**
 * Centralized translation keys for skill attributes from `skills.json`.
 *
 * Keeping the keys here gives contributors autocomplete, hover docs, and a
 * single place to update aliases that map to the same localized entry.
 */
export const SKILL_ATTR = {
	/** ATK */
	ATK: "attributes.ATK",

	/** ATK Boost */
	AtkUp: "attributes.AtkUp",

	/** ATK Reduce */
	AtkDown: "attributes.AtkDown",

	/** +Weapon Attack Range */
	AtkRangeUp: "attributes.AtkRangeUp",

	/** +Weapon Attack Range */
	AttackRange: "attributes.AtkRangeUp",

	/** +Weapon Attack Range per Stack */
	AtkRangeUpPerStack: "attributes.AtkRangeUpLayer",

	/** ATK SPD Boost */
	AtkSpeedUp: "attributes.AtkSpeedUp",

	/** ATK SPD Boost */
	AttackSpeed: "attributes.AtkSpeedUp",

	/** ATK SPD Boost per stack */
	AtkSpeedUpPerStack: "attributes.AtkSpeedUpLayer",

	/** ATK SPD Boost Duration */
	AtkSpeedUpTime: "attributes.AtkSpeedUpTime",

	/** Additional DMG Duration */
	BonusDamageLastTime: "attributes.BonusDamageLastTime",

	/** Additional DMG */
	BonusDamageRate: "attributes.BonusDamageRate",

	/** Additional DMG */
	BonusDmg: "attributes.BonusDmg",

	/** Additional DMG Duration */
	BonusDmgTime: "attributes.BonusDmgTime",

	/** Immobilization Duration */
	BoundDuration: "attributes.BoundSustain",

	/** Projectile DMG */
	BullutDamage: "attributes.BullutDamage",

	/** Projectile DMG - Phase 2 */
	BullutDamage2: "attributes.BullutDamage2",

	/** Projectile DMG - Phase 3 */
	BullutDamage3: "attributes.BullutDamage3",

	/** Number of Projectiles */
	BullutNum: "attributes.BullutNum",

	/** Projectile Calibre */
	BullutWidth: "attributes.BullutWidth",

	/** Projectile Calibre - Phase 2 */
	BullutWidth2: "attributes.BullutWidth2",

	/** Projectile Calibre - Phase 3 */
	BullutWidth3: "attributes.BullutWidth3",

	/** 1-Hit DMG */
	ComboDamage1: "attributes.ComboDamage1",

	/** 2-Hit DMG */
	ComboDamage2: "attributes.ComboDamage2",

	/** 3-Hit DMG */
	ComboDamage3: "attributes.ComboDamage3",

	/** 4-Hit DMG */
	ComboDamage4: "attributes.ComboDamage4",

	/** 5-Hit DMG */
	ComboDamage5: "attributes.ComboDamage5",

	/** Normal Hit DMG Radius */
	ComboDamageRadius: "attributes.ComboDamageRadius",

	/** CRIT DMG Boost per stack */
	CritDmgUpPerStack: "attributes.CrdUpLayer",

	/** CRIT Chance Boost */
	CritUp: "attributes.CriUp",

	/** CRIT Chance Boost */
	CriUp: "attributes.CriUp",

	/** CRIT Chance Boost */
	CritChance: "attributes.CriUp",

	/** CRIT DMG Boost */
	CrdUp: "attributes.CrdUp",

	/** CRIT DMG Boost */
	CritDamage: "attributes.CrdUp",

	/** CRIT Chance Boost per stack */
	CritUpPerStack: "attributes.CriUpLayer",

	/** Cross-Shaped Area Length */
	CrossDamageLength: "attributes.CrossDamageLength",

	/** Cross-Shaped Area Width */
	CrossDamageWidth: "attributes.CrossDamageWidth",

	/** DEF */
	DEF: "attributes.DEF",

	/** DEF Decrease */
	DefDown: "attributes.DefDown",

	/** DMG */
	DMG: "attributes.Damage",

	/** DMG Radius */
	DamageRadius: "attributes.DamageRadius",

	/** [Volt Rush] DMG Boost */
	Damage_ConsumeSecondSp: "attributes.Damage_ConsumeSecondSp",

	/** DEF Boost */
	DefUp: "attributes.DefUp",

	/** DEF Boost per stack */
	DefUpPerStack: "attributes.DefUpLayer",

	/** DEF Boost Cap per stack */
	DefUpLayerSup: "attributes.DefUpLayerSup",

	/** DMG Boost */
	DmgUp: "attributes.DmgUp",

	/** DMG Boost per stack */
	DmgUpPerStack: "attributes.DmgUpLayer",

	/** DMG Boost Per Buff */
	DmgUpPerBuff: "attributes.DmgUpPerBuff",

	/** Skill DMG Boost */
	DmgUpSkill: "attributes.DmgUpSkill",

	/** DMG Boost Duration */
	DmgUpDuration: "attributes.DmgUpTime",

	/** Weapon DMG Boost */
	DmgUpWeapon: "attributes.DmgUpWeapon",

	/** DMG Taken Boost */
	DmgdDown: "attributes.DmgdDown",

	/** Damage Received */
	DamagedRate: "attributes.DamagedRate",

	/** Tolerance Cap */
	ToleranceCap: "attributes.ToleranceCap",

	/** DMG Taken Decrease per stack */
	DmgdDownPerStack: "attributes.DmgdDownLayer",

	/** Enemy DMG Taken Increase */
	DmgdUp: "attributes.DmgdUp",

	/** DoT */
	DotDamage: "attributes.DotDamage",

	/** Effect Percentage */
	EffectPercentage: "attributes.DotExplodeRate",

	/** Effect Radius */
	EffectRadius: "attributes.EffectRadius",

	/** Effect Radius for Teammates */
	EffectRadiusAlly: "attributes.EffectRadiusAlly",

	/** Effect Radius for Opponents */
	EffectRadiusEnemy: "attributes.EffectRadiusEnemy",

	/** Resolve Boost */
	ResolveUp: "attributes.Enmity",

	/** Resolve */
	EnmityValue: "attributes.EnmityValue",

	/** Explosion DMG */
	ExploreDamage: "attributes.ExploreDamage",

	/** Explosion DMG - Phase 2 */
	ExploreDamage2: "attributes.ExploreDamage2",

	/** Explosion DMG - Phase 3 */
	ExploreDamage3: "attributes.ExploreDamage3",

	/** Explosion DMG - Phase 4 */
	ExploreDamage4: "attributes.ExploreDamage4",

	/** Explosion Radius */
	ExploreRadius: "attributes.ExploreRadius",

	/** 2-Hit Explosion Radius */
	ExploreRadius2: "attributes.ExploreRadius2",

	/** 3-Hit Explosion Radius */
	ExploreRadius3: "attributes.ExploreRadius3",

	/** 4-Hit Explosion Radius */
	ExploreRadius4: "attributes.ExploreRadius4",

	/** Plunge DMG */
	FallAttackDemage: "attributes.FallAttackDemage",

	/** Plunge 2-Hit DMG */
	FallAttackDemage2: "attributes.FallAttackDemage2",

	/** Plunge DMG Boost per stack */
	FallAttackRateLayer: "attributes.FallAttackRateLayer",

	/** Endpoint DMG */
	GoalDamage: "attributes.GoalDamage",

	/** Endpoint DMG Radius */
	GoalDamageRadius: "attributes.GoalDamageRadius",

	/** Healing */
	Heal: "attributes.Heal",

	/** Charged Attack DMG */
	HeavyAttackDemage: "attributes.HeavyAttackDemage",

	/** Charged Attack Finisher DMG */
	HeavyAttackDemage2: "attributes.HeavyAttackDemage2",

	/** Charged Thrust Damage */
	HeavyAttackDemage3: "attributes.HeavyAttackDemage3",

	/** Charged Attack AoE */
	HeavyAttackRange: "attributes.HeavyAttackRange",

	/** HP Recovery per second */
	HPRecovPerSecond: "attributes.Hot",

	/** Max Shield */
	MaxEs: "attributes.MaxEs",

	/** Shield */
	Shield: "attributes.MaxEs",

	/** Max HP */
	MaxHp: "attributes.MaxHp",

	/** Max HP Boost */
	MaxHpUp: "attributes.MaxHpUp",

	/** Max Firing Range */
	MaxShootRange: "attributes.MaxShootRange",

	/** Max Sanity */
	MaxSp: "attributes.MaxSp",

	/** Melee Weapon Trigger Probability */
	MeleeTriggerProb: "attributes.MeleeTriggerProb",

	/** Meter */
	Meter: "attributes.Meter",

	/** Multiplication symbol */
	Multi: "attributes.Multi",

	/** Multishot Boost per stack */
	MultiShootUpPerStack: "attributes.MultiShootUpLayer",

	/** Multishot Boost per stack */
	MultiShootUpLayer: "attributes.MultiShootUpLayer",

	/** Multishot */
	Multishot: "attributes.MultiShootUpLayer",

	/** Ultra Shield */
	OverES: "attributes.OverES",

	/** Paralysis Duration */
	ParalysisDuration: "attributes.ParalysisSustain",

	/** Path DMG */
	PathDamage: "attributes.PathDamage",

	/** Path DMG Radius */
	PathDamageRadius: "attributes.PathDamageRadius",

	/** Path DMG Width */
	PathDamageWidth: "attributes.PathDamageWidth",

	/** Ranged Weapon Trigger Probability */
	RangedTriggerProb: "attributes.RangedTriggerProb",

	/** Beam DMG */
	RayDamage: "attributes.RayDamage",

	/** Beam DMG - Phase 2 */
	RayDamage2: "attributes.RayDamage2",

	/** Beam DMG - Phase 3 */
	RayDamage3: "attributes.RayDamage3",

	/** Beam Length */
	RayLength: "attributes.RayLength",

	/** Ricochet DMG */
	ReboundDamage: "attributes.ReboundDamage",

	/** Ricochet Distance */
	ReboundDis: "attributes.ReboundDis",

	/** Second */
	Second: "attributes.Second",

	/** Shooting DMG */
	ShootingDamage: "attributes.ShootingDamage",

	/** Shooting DMG Radius */
	ShootingDamageRadius: "attributes.ShootingDamageRadius",

	/** Shots per second */
	ShootingPerSecond: "attributes.ShootingPerSecond",

	/** Firing Interval */
	ShootingRate: "attributes.ShootingRate",

	/** Firing Interval - Phase 2 */
	ShootingRate2: "attributes.ShootingRate2",

	/** Firing Interval - Phase 3 */
	ShootingRate3: "attributes.ShootingRate3",

	/** Firing Interval - Phase 4 */
	ShootingRate4: "attributes.ShootingRate4",

	/** [Artificer Greatsword] Damage */
	Skill02_Damage01: "attributes.Skill02_Damage01",

	/** [Artificer Cannon] Projectile Damage */
	Skill02_Damage02: "attributes.Skill02_Damage02",

	/** [Artificer Cannon] Fused Shell Damage */
	Skill02_Damage03: "attributes.Skill02_Damage03",

	/** Sanity Cost per [Artificer Supply] stack */
	Skill02_PerSp: "attributes.Skill02_PerSp",

	/** [Artificer Greatsword] Area of Effect */
	Skill02_Range01: "attributes.Skill02_Range01",

	/** [Artificer Greatsword] Projectile Area of Effect */
	Skill02_Range02: "attributes.Skill02_Range02",

	/** Skill DMG Boost */
	SkillDmgUp: "attributes.SkillDmgUp",

	/** Skill DMG Boost Duration */
	SkillDmgUpTime: "attributes.SkillDmgUpTime",

	/** Skill DMG */
	SkillDamage: "attributes.SkillExecuteDamage",

	/** Skill DMG Radius */
	SkillDamageRadius: "attributes.SkillExecuteDamageRadius",

	/** Skill Intensity Boost */
	SkillIntenUp: "attributes.SkillIntenUp",

	/** Skill Intensity Boost per stack */
	SkillIntenUpPerStack: "attributes.SkillIntenUpLayer",

	/** Skill Intensity */
	SkillIntensity: "attributes.SkillIntensity",

	/** Skill Efficiency */
	SkillEfficiency: "attributes.SkillEfficiency",

	/** Skill Range Boost */
	SkillRangeUp: "attributes.SkillRangeUp",

	/** Skill Range Boost */
	SkillRange: "attributes.SkillRangeUp",

	/** Skill Duration */
	SkillDuration: "attributes.SkillSustain",

	/** Hitstun / Knockdown Recovery */
	HitRecovery: "attributes.HitMontageRate",

	/** Skill SPD Boost */
	SkillSpeedUp: "attributes.SkillSpeedUp",

	/** Skill SPD Boost per stack */
	SkillSpeedUpPerStack: "attributes.SkillSpeedUpLayer",

	/** Skill SPD Boost Duration */
	SkillSpeedUpTime: "attributes.SkillSpeedUpTime",

	/** Sliding Attack DMG */
	SlideAttackDemage: "attributes.SlideAttackDemage",

	/** Movement SPD Decrease Duration */
	SlowDuration: "attributes.SlowSustain",

	/** Sanity Cost per second */
	SpPerSecond: "attributes.SpChangeScd",

	/** Sanity Cost */
	SpCost: "attributes.SpCost",

	/** Sanity Recovery */
	SpRecovery: "attributes.SpIncrease",

	/** Sanity Recovery Probability */
	SpRecoveryProb: "attributes.SpIncreaseProb",

	/** Sanity Recovery Boost */
	SpRate: "attributes.SpRate",

	/** Morale Boost */
	MoraleUp: "attributes.Strong",

	/** Morale */
	StrongValue: "attributes.StrongValue",

	/** Morale Boost per stack */
	MoralePerStack: "attributes.StrongLayer",

	/** Stun Duration */
	StunDuration: "attributes.StunSustain",

	/** Summon DMG */
	SummonedDamage: "attributes.SummonedDamage",

	/** Summon DMG Radius */
	SummonedDamageRadius: "attributes.SummonedDamageRadius",

	/** Summon Effect Radius */
	SummonedEffectRadius: "attributes.SummonedEffectRadius",

	/** Summon Healing */
	SummonedHeal: "attributes.SummonedHeal",

	/** Max Summon Amount */
	SummonedMaxCount: "attributes.SummonedMaxCount",

	/** Summon Duration */
	SummonedDuration: "attributes.SummonedSustain",

	/** Duration */
	Duration: "attributes.Sustain",

	/** Duration */
	Sustain: "attributes.Sustain",

	/** Taunt Duration */
	TauntDuration: "attributes.TauntSustain",

	/** Effect Trigger Probability */
	TriggerProb: "attributes.TriggerProb",

	/** Effect Trigger Probability */
	TriggerProbability: "attributes.TriggerProb",

	/** Trigger Probability Boost */
	TriggerProbUp: "attributes.TriggerProbUp",

	/** Trigger Probability Boost per stack */
	TriggerProbUpPerStack: "attributes.TriggerProbUpLayer",

} as const;

export type SkillAttributeKey = typeof SKILL_ATTR[keyof typeof SKILL_ATTR];
