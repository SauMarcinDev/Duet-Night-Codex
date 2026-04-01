"use client";

import { useUiDictionary } from "@/components/codex/locale/UiDictionaryContext";
import { useCodexSettings } from "@/components/codex/settings/CodexSettingsContext";
import {
  IconAccessibility,
  IconClose,
  IconDev,
  IconDisplay,
  IconSettings,
  IconWarning,
  SectionHeader,
  ToggleRow,
} from "@/components/codex/settings/codexSettingsUi";
import { createTranslator } from "@/lib/i18n";

function PrecisionControl({
  skillAttributeDecimals,
  setSkillAttributeDecimals,
  minSkillAttributeDecimals,
  maxSkillAttributeDecimals,
  tt,
}: {
  skillAttributeDecimals: number;
  setSkillAttributeDecimals: (value: number) => void;
  minSkillAttributeDecimals: number;
  maxSkillAttributeDecimals: number;
  tt: (key: string, fallback: string, params?: Record<string, string | number>) => string;
}) {
  const precisionOptions = Array.from(
    { length: maxSkillAttributeDecimals - minSkillAttributeDecimals + 1 },
    (_, index) => minSkillAttributeDecimals + index
  );

  return (
    <div
      style={{
        padding: "14px",
        borderRadius: "12px",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        marginBottom: "8px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <div>
          <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: "white" }}>
            {tt("ui.codexSettings.precision.label", "Number precision")}
          </p>
          <p
            style={{
              margin: "2px 0 0",
              fontSize: "10px",
              color: "rgba(180,165,210,0.7)",
              lineHeight: 1.4,
            }}
          >
            {tt(
              "ui.codexSettings.precision.description",
              "Max decimal places for skill values and base ATK."
            )}
          </p>
        </div>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "28px",
            height: "28px",
            borderRadius: "7px",
            background: "rgba(240,192,96,0.15)",
            border: "1px solid rgba(240,192,96,0.35)",
            fontSize: "13px",
            fontWeight: 700,
            color: "var(--accent-gold)",
            fontFamily: "monospace",
          }}
        >
          {skillAttributeDecimals}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          onClick={() => setSkillAttributeDecimals(skillAttributeDecimals - 1)}
          disabled={skillAttributeDecimals <= minSkillAttributeDecimals}
          aria-label={tt(
            "ui.codexSettings.actions.decreasePrecision",
            "Decrease precision"
          )}
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "7px",
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.08)",
            color: "white",
            fontSize: "16px",
            lineHeight: 1,
            cursor:
              skillAttributeDecimals <= minSkillAttributeDecimals
                ? "not-allowed"
                : "pointer",
            opacity: skillAttributeDecimals <= minSkillAttributeDecimals ? 0.35 : 1,
            transition: "background 0.15s",
            flexShrink: 0,
          }}
        >
          -
        </button>

        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: `repeat(${precisionOptions.length}, minmax(0, 1fr))`,
            gap: "6px",
          }}
        >
          {precisionOptions.map((option) => {
            const isActive = option === skillAttributeDecimals;

            return (
              <button
                key={option}
                type="button"
                onClick={() => setSkillAttributeDecimals(option)}
                style={{
                  height: "24px",
                  borderRadius: "7px",
                  border: `1px solid ${
                    isActive ? "rgba(240,192,96,0.45)" : "rgba(255,255,255,0.14)"
                  }`,
                  background: isActive
                    ? "linear-gradient(135deg, rgba(180,96,214,0.38) 0%, rgba(240,192,96,0.20) 100%)"
                    : "rgba(255,255,255,0.05)",
                  color: isActive ? "white" : "rgba(220,214,236,0.82)",
                  fontSize: "11px",
                  fontWeight: 700,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  transition: "background 0.15s, border-color 0.15s, color 0.15s",
                  boxShadow: isActive ? "0 0 14px rgba(240,192,96,0.12)" : "none",
                }}
              >
                {option}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setSkillAttributeDecimals(skillAttributeDecimals + 1)}
          disabled={skillAttributeDecimals >= maxSkillAttributeDecimals}
          aria-label={tt(
            "ui.codexSettings.actions.increasePrecision",
            "Increase precision"
          )}
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "7px",
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.08)",
            color: "white",
            fontSize: "16px",
            lineHeight: 1,
            cursor:
              skillAttributeDecimals >= maxSkillAttributeDecimals
                ? "not-allowed"
                : "pointer",
            opacity: skillAttributeDecimals >= maxSkillAttributeDecimals ? 0.35 : 1,
            transition: "background 0.15s",
            flexShrink: 0,
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function DangerZone({
  showUnreleasedContent,
  setShowUnreleasedContent,
  tt,
}: {
  showUnreleasedContent: boolean;
  setShowUnreleasedContent: (value: boolean) => void;
  tt: (key: string, fallback: string, params?: Record<string, string | number>) => string;
}) {
  return (
    <div
      style={{
        borderRadius: "14px",
        border: "1px solid rgba(220,60,60,0.45)",
        background:
          "linear-gradient(135deg, rgba(80,15,15,0.9) 0%, rgba(60,10,20,0.85) 100%)",
        overflow: "hidden",
        boxShadow: "0 0 30px rgba(200,40,40,0.1) inset",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 14px",
          borderBottom: "1px solid rgba(220,60,60,0.25)",
          background: "rgba(200,40,40,0.12)",
        }}
      >
        <span style={{ color: "rgba(255,100,100,1)", display: "flex", alignItems: "center" }}>
          <IconWarning />
        </span>
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(255,120,120,0.92)",
          }}
        >
          {tt("ui.codexSettings.unreleased.header", "Warning - Unreleased content")}
        </span>
      </div>

      <div
        style={{
          padding: "12px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 600,
              color: "rgba(255,210,210,0.95)",
            }}
          >
            {tt(
              "ui.codexSettings.toggles.showUnreleasedContent.label",
              "Show unreleased content"
            )}
          </p>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "10px",
              color: "rgba(255,185,185,0.7)",
              lineHeight: 1.45,
            }}
          >
            {tt(
              "ui.codexSettings.toggles.showUnreleasedContent.description",
              "Data may be incomplete, inaccurate, or subject to change at any time without notice."
            )}
          </p>
        </div>

        <div
          onClick={() => setShowUnreleasedContent(!showUnreleasedContent)}
          style={{
            position: "relative",
            width: "44px",
            height: "24px",
            borderRadius: "12px",
            background: showUnreleasedContent
              ? "rgba(220,50,50,0.75)"
              : "rgba(255,255,255,0.1)",
            border: `1px solid ${
              showUnreleasedContent
                ? "rgba(255,100,100,0.7)"
                : "rgba(255,255,255,0.18)"
            }`,
            transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
            cursor: "pointer",
            flexShrink: 0,
            boxShadow: showUnreleasedContent
              ? "0 0 14px rgba(220,50,50,0.45)"
              : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "3px",
              left: showUnreleasedContent ? "22px" : "3px",
              width: "16px",
              height: "16px",
              borderRadius: "50%",
              background: showUnreleasedContent
                ? "rgba(255,200,200,1)"
                : "rgba(255,255,255,0.8)",
              transition: "left 0.2s cubic-bezier(0.34,1.56,0.64,1)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
            }}
          />
        </div>
      </div>

      {showUnreleasedContent ? (
        <div
          style={{
            margin: "0 14px 12px",
            padding: "8px 10px",
            borderRadius: "8px",
            background: "rgba(220,50,50,0.15)",
            border: "1px solid rgba(220,60,60,0.3)",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "10px",
              color: "rgba(255,170,170,0.9)",
              lineHeight: 1.5,
            }}
          >
            {tt(
              "ui.codexSettings.unreleased.activeNotice",
              "Unreleased content is now visible. Some entries may display placeholder values or be missing entirely."
            )}
          </p>
        </div>
      ) : null}
    </div>
  );
}

type CodexSettingsDialogProps = {
  onClose: () => void;
};

export function CodexSettingsDialog({ onClose }: CodexSettingsDialogProps) {
  const uiDictionary = useUiDictionary();
  const t = createTranslator(uiDictionary);
  const {
    skillAttributeDecimals,
    setSkillAttributeDecimals,
    minSkillAttributeDecimals,
    maxSkillAttributeDecimals,
    applyWeaponSkillEffectsByDefault,
    setApplyWeaponSkillEffectsByDefault,
    showCharacterSkinSelectors,
    setShowCharacterSkinSelectors,
    showUnreleasedContent,
    setShowUnreleasedContent,
    showInternalIds,
    setShowInternalIds,
    showInternalNames,
    setShowInternalNames,
    showWedgesSimpleName,
    setShowWedgesSimpleName,
    useTrackShapeAsName,
    setUseTrackShapeAsName,
    useVividRarityTheme,
    setUseVividRarityTheme,
    highContrast,
    setHighContrast,
    compactCards,
    setCompactCards,
  } = useCodexSettings();

  const tt = (
    key: string,
    fallback: string,
    params?: Record<string, string | number>
  ) => t(key, params) ?? fallback;
  const soonBadge = tt("ui.codexSettings.badges.soon", "Soon");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tt("ui.codexSettings.dialog.ariaLabel", "Settings")}
      style={{
        position: "relative",
        zIndex: 2147483647,
        width: "min(92vw, 560px)",
        maxHeight: "90vh",
        overflowY: "auto",
        borderRadius: "20px",
        background: "linear-gradient(160deg, #211838 0%, #1a1230 60%, #1e1530 100%)",
        border: "1px solid rgba(168,100,220,0.3)",
        boxShadow:
          "0 32px 96px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.05) inset, 0 1px 0 rgba(255,255,255,0.1) inset",
        padding: "0",
        animation: "fade-up 0.22s cubic-bezier(0.34,1.56,0.64,1) both",
      }}
    >
      <div className="codex-settings-sticky-header" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            height: "3px",
            borderRadius: "20px 20px 0 0",
            background:
              "linear-gradient(90deg, var(--accent-purple) 0%, var(--accent-gold) 50%, var(--accent-teal) 100%)",
          }}
        />

        <div style={{ padding: "20px 22px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "rgba(168,100,220,0.2)",
                  border: "1px solid rgba(168,100,220,0.35)",
                  color: "var(--accent-purple)",
                  flexShrink: 0,
                }}
              >
                <IconSettings />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "white", lineHeight: 1.2 }}>
                  {tt("ui.codexSettings.dialog.title", "Codex Settings")}
                </h3>
                <p
                  style={{
                    margin: "3px 0 0",
                    fontSize: "11px",
                    color: "rgba(180,165,210,0.75)",
                    lineHeight: 1.3,
                  }}
                >
                  {tt(
                    "ui.codexSettings.dialog.subtitle",
                    "Customize how data is displayed and explored."
                  )}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "30px",
                height: "30px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "rgba(200,190,230,0.8)",
                cursor: "pointer",
                transition: "background 0.15s, color 0.15s",
                flexShrink: 0,
              }}
              onMouseEnter={(event) => {
                (event.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.12)";
                (event.currentTarget as HTMLButtonElement).style.color = "white";
              }}
              onMouseLeave={(event) => {
                (event.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.06)";
                (event.currentTarget as HTMLButtonElement).style.color =
                  "rgba(200,190,230,0.8)";
              }}
            >
              <IconClose />
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "18px 22px 22px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div>
          <SectionHeader
            icon={<IconDisplay />}
            label={tt("ui.codexSettings.sections.display", "Display")}
          />

          <PrecisionControl
            skillAttributeDecimals={skillAttributeDecimals}
            setSkillAttributeDecimals={setSkillAttributeDecimals}
            minSkillAttributeDecimals={minSkillAttributeDecimals}
            maxSkillAttributeDecimals={maxSkillAttributeDecimals}
            tt={tt}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.applyWeaponSkillEffects.label",
                "Apply weapon skill effects"
              )}
              description={tt(
                "ui.codexSettings.toggles.applyWeaponSkillEffects.description",
                "Use skill-based stat modifiers by default on weapon detail pages."
              )}
              value={applyWeaponSkillEffectsByDefault}
              onChange={setApplyWeaponSkillEffectsByDefault}
            />
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.showCharacterSkinSelectors.label",
                "Show character skin selector on archive"
              )}
              description={tt(
                "ui.codexSettings.toggles.showCharacterSkinSelectors.description",
                "Display the character skin selector on character cards in the archive grid."
              )}
              value={showCharacterSkinSelectors}
              onChange={setShowCharacterSkinSelectors}
            />
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.compactDetailCards.label",
                "Compact detail cards"
              )}
              description={tt(
                "ui.codexSettings.toggles.compactDetailCards.description",
                "Condense character and weapon info cards."
              )}
              value={compactCards}
              onChange={setCompactCards}
              badge={soonBadge}
            />
          </div>
        </div>

        <div>
          <SectionHeader
            icon={<IconAccessibility />}
            label={tt("ui.codexSettings.sections.accessibility", "Accessibility")}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.showWedgesSimpleName.label",
                "Show wedges simple name"
              )}
              description={tt(
                "ui.codexSettings.toggles.showWedgesSimpleName.description",
                "Hide wedge family or group prefixes in archive grid titles."
              )}
              value={showWedgesSimpleName}
              onChange={setShowWedgesSimpleName}
            />
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.useTrackShapeAsName.label",
                "Use track shape as name"
              )}
              description={tt(
                "ui.codexSettings.toggles.useTrackShapeAsName.description",
                "Display Flame, Moon, Diamond, and Circle instead of Assault, Sustain, Ability, and Specialisation."
              )}
              value={useTrackShapeAsName}
              onChange={setUseTrackShapeAsName}
            />
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.useVividRarityTheme.label",
                "Use vivid rarity theme"
              )}
              description={tt(
                "ui.codexSettings.toggles.useVividRarityTheme.description",
                "Apply the colorful geniemons rarity palette to all rarity-based archive cards."
              )}
              value={useVividRarityTheme}
              onChange={setUseVividRarityTheme}
            />
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.highContrastMode.label",
                "High contrast mode"
              )}
              description={tt(
                "ui.codexSettings.toggles.highContrastMode.description",
                "Increase text and border contrast for readability."
              )}
              value={highContrast}
              onChange={setHighContrast}
            />
          </div>
        </div>

        <div>
          <SectionHeader
            icon={<IconDev />}
            label={tt("ui.codexSettings.sections.developer", "Developer")}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.showInternalIds.label",
                "Show internal IDs"
              )}
              description={tt(
                "ui.codexSettings.toggles.showInternalIds.description",
                "Display raw data IDs used in the source files."
              )}
              value={showInternalIds}
              onChange={setShowInternalIds}
            />
            <ToggleRow
              label={tt(
                "ui.codexSettings.toggles.showInternalNames.label",
                "Show internal names"
              )}
              description={tt(
                "ui.codexSettings.toggles.showInternalNames.description",
                "Use file-based internal names as the primary title where available."
              )}
              value={showInternalNames}
              onChange={setShowInternalNames}
            />
          </div>
        </div>

        <DangerZone
          showUnreleasedContent={showUnreleasedContent}
          setShowUnreleasedContent={setShowUnreleasedContent}
          tt={tt}
        />

        <p
          style={{
            margin: 0,
            fontSize: "10px",
            color: "rgba(160,145,190,0.5)",
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          {tt(
            "ui.codexSettings.footer.placeholderNote",
            'Settings marked "Soon" are placeholders and may change in future updates.',
            { badge: soonBadge }
          )}
        </p>
      </div>
    </div>
  );
}
