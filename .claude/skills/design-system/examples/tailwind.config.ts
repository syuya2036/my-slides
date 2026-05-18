/**
 * Tailwind 用の Design System トークン設定。
 * 既存の tailwind.config.ts の `theme.extend` にマージして使う。
 *
 * 命名規約: `ds-` プレフィックスで Design System 由来のトークンであることを明示する。
 * 例: `bg-ds-navy`, `text-ds-sky`, `ring-ds-sky`
 */

import type { Config } from "tailwindcss";

const dsTheme: NonNullable<Config["theme"]>["extend"] = {
  colors: {
    "ds-navy": "#0D1B2A",
    "ds-sky": "#4A82BF",
    "ds-destructive": "#EF4444",
    "ds-success": "#10B981",
    "ds-warning": "#F59E0B",
    "ds-info": "#3B82F6",
  },
  fontFamily: {
    sans: [
      "Noto Sans JP",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "sans-serif",
    ],
  },
  fontSize: {
    "ds-display": ["60px", { fontWeight: "700", lineHeight: "1.1" }],
    "ds-h1": ["48px", { fontWeight: "700", lineHeight: "1.2" }],
    "ds-h2": ["36px", { fontWeight: "700", lineHeight: "1.25" }],
    "ds-h3": ["30px", { fontWeight: "500", lineHeight: "1.3" }],
    "ds-h4": ["24px", { fontWeight: "600", lineHeight: "1.35" }],
    "ds-body-lg": ["18px", { fontWeight: "400", lineHeight: "1.7" }],
    "ds-body": ["16px", { fontWeight: "400", lineHeight: "1.7" }],
    "ds-body-sm": ["14px", { fontWeight: "400", lineHeight: "1.6" }],
    "ds-caption": ["12px", { fontWeight: "400", lineHeight: "1.5" }],
  },
  transitionDuration: {
    "ds-fast": "200ms",
    "ds-base": "300ms",
    "ds-slow": "400ms",
  },
  transitionTimingFunction: {
    "ds-out": "cubic-bezier(0.16, 1, 0.3, 1)",
  },
};

export default dsTheme;
