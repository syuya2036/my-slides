/**
 * 契約 19: Empty State は指示を含む
 *   - "データがありません" で終わらせない
 *   - "次に何をすればよいか" を示す CTA を必ず置く
 * 契約 03 / 23: アクションは動詞で終わる具体的な文言
 * 契約 05: 音量を上げない — 中央寄せ + Gray 基調で静かに
 */

import type { ReactNode } from "react";
import { Button } from "./Button";

type Props = {
  icon?: ReactNode;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ icon, title, message, actionLabel, onAction }: Props) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-gray-200 bg-gray-50 px-6 py-12 text-center"
    >
      {icon && (
        <div aria-hidden="true" className="text-gray-400">
          {icon}
        </div>
      )}
      <h3 className="text-ds-h4 text-ds-navy">{title}</h3>
      <p className="max-w-sm text-ds-body text-gray-600">{message}</p>
      {actionLabel && onAction && (
        <div className="mt-2">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

/**
 * 使い方の例:
 *
 * <EmptyState
 *   title="プロジェクトがありません"
 *   message="最初のプロジェクトを作成して始めましょう"
 *   actionLabel="新規プロジェクトを作成する"
 *   onAction={() => router.push("/projects/new")}
 * />
 */
