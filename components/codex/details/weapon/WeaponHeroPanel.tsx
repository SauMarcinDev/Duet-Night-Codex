"use client";

import type { ReactNode } from "react";
import { SmartImage } from "@/components/codex/media/SmartImage";

type WeaponHeroPanelProps = {
  weaponIcon?: string;
  localizedWeaponType: string;
  displayName: string;
  weaponId: number;
  showInternalIds: boolean;
  localizedWeaponCategory: string;
  localizedAttackType: string;
  isConsonanceWeapon: boolean;
  localizedWeaponKind: string;
  weaponImageBases: string[];
  weaponImage: string;
  releaseNoticeBadge?: ReactNode;
};

export function WeaponHeroPanel({
  weaponIcon,
  localizedWeaponType,
  displayName,
  weaponId,
  showInternalIds,
  localizedWeaponCategory,
  localizedAttackType,
  isConsonanceWeapon,
  localizedWeaponKind,
  weaponImageBases,
  weaponImage,
  releaseNoticeBadge,
}: WeaponHeroPanelProps) {
  return (
    <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden border-b border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.18)] md:h-full md:min-h-0 md:border-b-0 md:border-r">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_55%,rgba(203,132,46,0.14)_0%,transparent_62%)] mix-blend-screen" />
      <div className="pointer-events-none absolute inset-[-40%_-60%] z-[1] rotate-[18deg] bg-[linear-gradient(115deg,transparent_38%,rgba(255,220,120,0.04)_47%,rgba(255,240,180,0.10)_50%,rgba(255,220,120,0.04)_53%,transparent_62%)]" />

      <div className="absolute left-0 top-0 z-20 w-full">
        <div className="flex items-start gap-3 p-4 pb-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,200,80,0.22)] bg-[rgba(0,0,0,0.55)] shadow-lg backdrop-blur-md"
            style={{ boxShadow: "0 0 18px rgba(203,132,46,0.18), inset 0 0 0 1px rgba(255,200,80,0.12)" }}
          >
            {weaponIcon ? (
              <SmartImage
                bases={[`/common/weapon_type/${weaponIcon}`]}
                alt={localizedWeaponType}
                width={48}
                height={48}
                formats={["svg"]}
                className="opacity-90 saturate-0 brightness-[2.2] drop-shadow-[0_2px_6px_rgba(255,200,80,0.35)]"
              />
            ) : (
              <span className="text-white opacity-50">?</span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            {releaseNoticeBadge ? (
              <div className="mb-1.5 flex items-center">
                {releaseNoticeBadge}
              </div>
            ) : null}
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="line-clamp-2 min-w-0 font-display text-xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] md:line-clamp-none md:whitespace-normal">
                {displayName}
              </h1>
              {showInternalIds && (
                <span className="rounded border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] px-2 py-1 font-mono text-[11px] font-bold leading-none text-[rgba(255,255,255,0.78)]">
                  {weaponId}
                </span>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest">
              <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[#f3f4f6] backdrop-blur-sm">{localizedWeaponCategory}</span>
              <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[#f3f4f6] backdrop-blur-sm">{localizedWeaponType}</span>
              <span className="rounded border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.08)] px-2 py-0.5 text-[#f3f4f6] backdrop-blur-sm">{localizedAttackType}</span>
              {isConsonanceWeapon && (
                <span
                  className="rounded border border-[rgba(240,192,96,0.32)] bg-[rgba(240,192,96,0.14)] px-2 py-0.5 text-[#f3c975] backdrop-blur-sm"
                  style={{ boxShadow: "0 0 8px rgba(240,192,96,0.12)" }}
                >
                  {localizedWeaponKind}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="mx-4 h-px bg-gradient-to-r from-[rgba(203,132,46,0.5)] via-[rgba(203,132,46,0.15)] to-transparent" />
      </div>

      <div className="relative flex h-full w-full flex-1 items-center justify-center p-8 pt-20 md:p-12 md:pt-20">
        <SmartImage
          bases={weaponImageBases}
          alt={displayName}
          className="relative z-10 h-full w-full max-h-[300px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-out hover:scale-[1.02] md:max-h-[90%]"
          fallback={<span className="text-white opacity-30">{weaponImage}</span>}
        />
      </div>
    </div>
  );
}
