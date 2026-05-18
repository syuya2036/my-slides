/**
 * 契約 03: ボタン文言は動詞で終わる（"OK" / "実行" ではなく "保存する" / "送信する"）
 * 契約 06: クリック後 100ms 以内にフィードバック（disabled 化 + スピナー）
 * 契約 09: focus-visible:ring-2 ring-ds-sky でキーボードフォーカスを可視化
 *
 * variant:
 *   - primary  : Calm Sky 主操作
 *   - secondary: 副次操作（ghost 寄り）
 *   - danger   : 不可逆操作（契約 07）
 *   - ghost    : ConfirmDialog のキャンセル側など、控えめな操作
 */

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  isLoading?: boolean;
  leftIcon?: ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 " +
  "text-ds-body font-medium transition-colors duration-ds-fast ease-ds-out " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-sky focus-visible:ring-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ds-sky text-white hover:bg-ds-sky/90",
  secondary: "bg-white text-ds-navy border border-gray-200 hover:bg-gray-50",
  danger: "bg-ds-destructive text-white hover:bg-ds-destructive/90",
  ghost: "bg-transparent text-ds-navy hover:bg-gray-100",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", isLoading = false, leftIcon, children, disabled, className = "", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={rest.type ?? "button"}
      // 契約 06: ローディング中は disabled で多重クリックを抑止
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {isLoading ? <Spinner /> : leftIcon}
      <span>{children}</span>
    </button>
  );
});

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}
