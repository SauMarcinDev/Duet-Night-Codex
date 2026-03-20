import { WeaponMultipliers, AllWeaponType } from "@/types";

/**
 * Default multipliers for each weapon type.
 * Note: Some keys use "Demage" to match the translation keys in legacy data.
 */
export const DEFAULT_WEAPON_MULTIPLIERS: Record<AllWeaponType, WeaponMultipliers[]> = {
	"Sword": [
		{ label: "ComboDamage1", value: 40, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage4", value: 82, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 113, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	],
	"Claymore": [
		{ label: "ComboDamage1", value: 40, isPercentage: true },
		{ label: "ComboDamage2", value: 45, isPercentage: true },
		{ label: "ComboDamage3", value: 50, isPercentage: true },
		{ label: "ComboDamage4", value: 120, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 55, isPercentage: true },
		{ label: "HeavyAttackDemage2", value: 50, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 73, isPercentage: true },
	],
	"Dualblade": [
		{ label: "ComboDamage1", value: 20, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage2", value: 25, isPercentage: true, suffix: "x 2" },
		{ label: "ComboDamage3", value: 38, isPercentage: true },
		{ label: "ComboDamage4", value: 43, isPercentage: true, suffix: "x 3" },
		{ label: "HeavyAttackDemage", value: 20, isPercentage: true, suffix: "x 6" },
		{ label: "HeavyAttackDemage2", value: 55, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 40, isPercentage: true, suffix: "x 2" },
	],
	"Katana": [
		{ label: "ComboDamage1", value: 20, isPercentage: true, suffix: "x 3" },
		{ label: "ComboDamage2", value: 30, isPercentage: true, suffix: "x 4" },
		{ label: "ComboDamage3", value: 40, isPercentage: true, suffix: "x 2 + 45%" },
		{ label: "ComboDamage4", value: 85, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 10, isPercentage: true, suffix: "x 9" },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	],
	"Polearm": [
		{ label: "ComboDamage1", value: 35, isPercentage: true },
		{ label: "ComboDamage2", value: 25, isPercentage: true, suffix: "x 3" },
		{ label: "ComboDamage3", value: 50, isPercentage: true },
		{ label: "ComboDamage4", value: 40, isPercentage: true },
		{ label: "ComboDamage5", value: 75, isPercentage: true },
		{ label: "HeavyAttackDemage", value: 10, isPercentage: true },
		{ label: "FallAttackDemage", value: 47, isPercentage: true },
		{ label: "SlideAttackDemage", value: 40, isPercentage: true },
	],
	"Swordwhip": [
		{ label: "ComboDamage1", value: 40, isPercentage: true },
		{ label: "ComboDamage2", value: 50, isPercentage: true },
		{ label: "ComboDamage3", value: 60, isPercentage: true },
		{ label: "ComboDamage4", value: 50, isPercentage: true, suffix: "x 2" },
		{ label: "HeavyAttackDemage", value: 16.1, isPercentage: true },
		{ label: "FallAttackDemage", value: 51, isPercentage: true },
		{ label: "SlideAttackDemage", value: 51, isPercentage: true },
	],
	"Crossbow": [
		{ label: "BullutDamage", value: 47, isPercentage: true },
	],
	"Pistol": [
		{ label: "BullutDamage", value: 71, isPercentage: true },
	],
	"Machinegun": [
		{ label: "BullutDamage", value: 6, isPercentage: true },
		{ label: "ShootingRate", value: 0.1, isPercentage: false },
	],
	"Bow": [
		{ label: "BullutDamage", value: 6.3, isPercentage: true },
	],
	"Shotgun": [
		{ label: "BullutDamage", value: 30, isPercentage: true },
	],
	"Cannon": [
		{ label: "ExploreDamage", value: 95, isPercentage: true },
		{ label: "ExploreRadius", value: 3, isPercentage: false, suffix: "Meter" },
	],
};

/**
 * Returns multipliers for a weapon type, allowing for manual overrides.
 * @param type The weapon type
 * @param overrides Optional custom multipliers to use instead of defaults
 */
export function getWeaponMultipliers(type: AllWeaponType, overrides?: WeaponMultipliers[]): WeaponMultipliers[] {
	return overrides || DEFAULT_WEAPON_MULTIPLIERS[type] || [];
}
