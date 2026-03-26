"use client";

import Image from "next/image";
import { getAssetPath } from "@/lib/assets";

/**
 * Global StatIcon component to display SVG icons for character and item stats.
 * Icons are sourced from /public/common/stat_icon/
 */

// Map logical stat names to SVG file names in /public/common/stat_icon/
const STAT_ICON_MAP: Record<string, string> = {
	hp: "HP",
	basehp: "HP",
	atk: "ATK",
	baseatk: "ATK",
	def: "DEF",
	basedef: "DEF",
	sanity: "SP",
	morale: "Morale",
	resolve: "Resolve",
	shield: "SHD",
	cri: "CRI",
	crd: "CRD",
	skillintensity: "Skill_Intensity",
	skillrange: "Skill_Range",
	skillduration: "Skill_Duration",
	skillefficiency: "Skill_Efficiency",
};

export interface StatIconProps {
	/** The name of the stat (e.g., 'hp', 'atk', 'Skill Intensity') */
	stat: string;
	/** Optional tailwind classes for sizing and styling */
	className?: string;
	/** Optional accessibility label */
	alt?: string;
}

export function StatIcon({ stat, className = "h-5 w-5", alt }: StatIconProps) {
	// Normalize key: lowercase and remove spaces/underscores for flexible matching
	const key = stat.toLowerCase().replace(/[\s_]/g, "");
	const iconBaseName = STAT_ICON_MAP[key] || stat;

	return (
		<div className={`relative inline-block ${className}`} title={alt || stat}>
				<Image
					src={getAssetPath(`/common/stat_icon/${iconBaseName}.svg`)}
					alt={alt || stat}
					fill
				className="object-contain"
				unoptimized // SVGs are already efficient and don't need Next.js Image Optimization
			/>
		</div>
	);
}
