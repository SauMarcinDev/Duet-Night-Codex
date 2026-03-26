"use client";

import { ReactNode } from "react";

export function IconSettings() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function IconClose() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function IconWarning() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function IconDisplay() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function IconAccessibility() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="5" r="1" />
      <path d="m9 20 3-6 3 6" />
      <path d="m6 8 6 2 6-2" />
      <path d="M12 10v4" />
    </svg>
  );
}

export function IconDev() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export function SectionHeader({
  icon,
  label,
  accent = false,
}: {
  icon: ReactNode;
  label: string;
  accent?: boolean;
}) {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "22px",
          height: "22px",
          borderRadius: "6px",
          background: accent
            ? "rgba(240,80,80,0.18)"
            : "rgba(168,100,220,0.18)",
          color: accent ? "rgba(255,120,120,1)" : "var(--accent-purple)",
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <span
        style={{
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: accent ? "rgba(255,150,150,0.9)" : "rgba(180,140,255,0.85)",
        }}
      >
        {label}
      </span>
      <div
        style={{
          flex: 1,
          height: "1px",
          background: accent
            ? "rgba(240,80,80,0.18)"
            : "rgba(168,100,220,0.12)",
        }}
      />
    </div>
  );
}

export function ToggleRow({
  label,
  description,
  value,
  onChange,
  disabled = false,
  badge,
}: {
  label: string;
  description?: string;
  value: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
  badge?: string;
}) {
  return (
    <div
      onClick={() => {
        if (!disabled && onChange) onChange(!value);
      }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        padding: "10px 12px",
        borderRadius: "10px",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        cursor: disabled ? "default" : "pointer",
        transition: "background 0.2s, border-color 0.2s",
        opacity: disabled ? 0.55 : 1,
      }}
      onMouseEnter={(event) => {
        if (!disabled) {
          (event.currentTarget as HTMLDivElement).style.background =
            "rgba(255,255,255,0.06)";
        }
      }}
      onMouseLeave={(event) => {
        if (!disabled) {
          (event.currentTarget as HTMLDivElement).style.background =
            "rgba(255,255,255,0.03)";
        }
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "white" }}>
            {label}
          </span>
          {badge ? (
            <span
              style={{
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "1px 5px",
                borderRadius: "4px",
                background: "rgba(168,100,220,0.2)",
                border: "1px solid rgba(168,100,220,0.35)",
                color: "rgba(200,150,255,0.9)",
              }}
            >
              {badge}
            </span>
          ) : null}
        </div>
        {description ? (
          <p
            style={{
              margin: "2px 0 0",
              fontSize: "10px",
              color: "rgba(180,165,210,0.75)",
              lineHeight: 1.4,
            }}
          >
            {description}
          </p>
        ) : null}
      </div>

      <div
        style={{
          position: "relative",
          width: "36px",
          height: "20px",
          borderRadius: "10px",
          background: value ? "rgba(168,100,220,0.7)" : "rgba(255,255,255,0.12)",
          border: `1px solid ${
            value ? "rgba(200,130,255,0.6)" : "rgba(255,255,255,0.15)"
          }`,
          transition: "background 0.2s, border-color 0.2s",
          flexShrink: 0,
          boxShadow: value ? "0 0 10px rgba(168,100,220,0.4)" : "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "2px",
            left: value ? "18px" : "2px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "white",
            transition: "left 0.2s cubic-bezier(0.34,1.56,0.64,1)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
          }}
        />
      </div>
    </div>
  );
}
