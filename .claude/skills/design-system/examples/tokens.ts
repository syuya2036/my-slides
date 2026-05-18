/**
 * Design System Tokens
 *
 * Color Palette / Typography を TypeScript の定数として表現したもの。
 * CSS-in-JS, inline style, クラス生成のいずれでも使えるよう as const で型付け。
 */

export const colors = {
  brand: {
    navy: "#0D1B2A",
    sky: "#4A82BF",
  },
  gray: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
  },
  semantic: {
    destructive: "#EF4444",
    success: "#10B981",
    warning: "#F59E0B",
    info: "#3B82F6",
  },
} as const;

/**
 * テキストカラーの用途別マッピング。
 * 本文には真っ黒（#000）を当てず、Gray-700 を使うこと。
 */
export const textColors = {
  heading: colors.brand.navy,
  body: colors.gray[700],
  caption: colors.gray[500],
  placeholder: colors.gray[400],
} as const;

/**
 * Type Scale。font-size と font-weight をペアで持つ。
 */
export const typography = {
  display: { size: 60, weight: 700 },
  h1: { size: 48, weight: 700 },
  h2: { size: 36, weight: 700 },
  h3: { size: 30, weight: 500 },
  h4: { size: 24, weight: 600 },
  bodyLarge: { size: 18, weight: 400 },
  body: { size: 16, weight: 400 },
  bodySmall: { size: 14, weight: 400 },
  caption: { size: 12, weight: 400 },
} as const;

export const fontFamily = {
  primary: `"Noto Sans JP", system-ui, -apple-system, "Segoe UI", sans-serif`,
} as const;

export type ColorToken = typeof colors;
export type TypographyToken = keyof typeof typography;
