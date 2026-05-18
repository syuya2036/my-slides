/**
 * 契約 07: 不可逆操作は明確に（danger 色 + 専用文言）
 * 契約 08: デフォルトは安全側（**初期フォーカスはキャンセル側**）
 * 契約 11: モーダルは画面を閉じ込めない（max-h: 90vh / overscroll-behavior: none）
 * 契約 23: ボタン文言は具体的に（"削除する" / "キャンセル"）
 *
 * ライブラリ非依存の薄いサンプル。実プロジェクトでは Radix UI Dialog や Headless UI に置き換える前提。
 */

import { useEffect, useRef } from "react";
import { Button } from "./Button";

type Props = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isConfirming?: boolean;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "キャンセル",
  onConfirm,
  onCancel,
  isConfirming = false,
}: Props) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  // 契約 08: 開いた瞬間にキャンセル側へフォーカス。
  // 破壊的操作を Enter / Space で誤発火させない。
  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  // Esc でキャンセル（戻れる導線を確実に置く: 契約 04）
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ds-navy/40 p-4"
      style={{ overscrollBehavior: "none" }} // 契約 10
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-desc"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-auto rounded-lg bg-white p-6 shadow-xl"
        style={{ maxHeight: "90vh" }} // 契約 11
      >
        <h2 id="confirm-title" className="text-ds-h4 text-ds-navy">
          {title}
        </h2>
        <p id="confirm-desc" className="mt-2 text-ds-body text-gray-700">
          {description}
        </p>

        <div className="mt-6 flex justify-end gap-2">
          <Button ref={cancelRef} variant="ghost" onClick={onCancel} disabled={isConfirming}>
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={onConfirm} isLoading={isConfirming}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
