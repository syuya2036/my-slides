/**
 * 契約 15: リアルタイムバリデーション（送信後にまとめて怒らない）
 * 契約 16: 入力途中でエラー表示しない（onBlur で初めて検証、ただし一度エラーになったら onChange で再検証）
 * 契約 17: 必須項目は最小限（必須は明示的に required を渡したフィールドのみ）
 * 契約 23 / 24: エラー文言は原因 + 解決策、冷静に
 * 契約 03 / 09: ラベルは具体的、focus-visible でリングを出す
 */

import { useState, type InputHTMLAttributes } from "react";

type ValidationResult = { ok: true } | { ok: false; message: string };
type Validator = (value: string) => ValidationResult;

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "onBlur"> & {
  label: string;
  helperText?: string;
  required?: boolean;
  validate?: Validator;
  value: string;
  onChange: (next: string) => void;
};

export function FormField({
  id,
  label,
  helperText,
  required = false,
  validate,
  value,
  onChange,
  ...inputProps
}: Props) {
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 契約 16: 入力中はエラーを出さない。ただし一度エラーが付いた後は
  // 修正フィードバックのため onChange でも再検証する（"怒り続けない"）。
  const handleChange = (next: string) => {
    onChange(next);
    if (touched && validate) {
      const r = validate(next);
      setError(r.ok ? null : r.message);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    if (!validate) return;
    const r = validate(value);
    setError(r.ok ? null : r.message);
  };

  const errorId = error ? `${id}-error` : undefined;
  const helperId = helperText ? `${id}-helper` : undefined;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-ds-body-sm text-gray-700">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-ds-destructive">
            *
          </span>
        )}
        {required && <span className="sr-only">（必須）</span>}
      </label>

      <input
        id={id}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        aria-invalid={!!error}
        aria-describedby={[errorId, helperId].filter(Boolean).join(" ") || undefined}
        aria-required={required || undefined}
        className={
          "rounded-md border bg-white px-3 py-2 text-ds-body text-gray-700 " +
          "placeholder:text-gray-400 transition-colors duration-ds-fast ease-ds-out " +
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-sky focus-visible:ring-offset-1 " +
          (error ? "border-ds-destructive" : "border-gray-200")
        }
        {...inputProps}
      />

      {error ? (
        <p id={errorId} className="text-ds-body-sm text-ds-destructive">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-ds-body-sm text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

/**
 * 標準的なバリデータの例。
 * 文言は契約 23 / 24 に従い、原因 + 次の行動を冷静に伝える。
 */
export const validators = {
  required: (label: string): Validator => (value) =>
    value.trim().length > 0 ? { ok: true } : { ok: false, message: `${label}を入力してください` },
  email: (): Validator => (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? { ok: true }
      : { ok: false, message: "メールアドレスの形式で入力してください（例: name@example.com）" },
};
