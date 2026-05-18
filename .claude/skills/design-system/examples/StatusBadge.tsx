/**
 * 契約 26: 状態は色だけに依存しない（テキスト + アイコンを必ず併用）
 *   Good: ✓ 公開中 / ✕ 停止中 / — 下書き
 *   Bad : 緑● / 赤● / 灰●  ← 色覚特性によって判別不能
 *
 * 契約 05: 音量を上げない — 背景は淡いトーンに留め、本文を主役にする
 */

type Status = "published" | "stopped" | "draft" | "pending";

type Props = {
  status: Status;
};

const styles: Record<Status, { label: string; icon: string; className: string }> = {
  published: {
    label: "公開中",
    icon: "✓",
    className: "bg-ds-success/10 text-ds-success",
  },
  stopped: {
    label: "停止中",
    icon: "✕",
    className: "bg-ds-destructive/10 text-ds-destructive",
  },
  draft: {
    label: "下書き",
    icon: "—",
    className: "bg-gray-100 text-gray-600",
  },
  pending: {
    label: "確認待ち",
    icon: "…",
    className: "bg-ds-warning/10 text-ds-warning",
  },
};

export function StatusBadge({ status }: Props) {
  const { label, icon, className } = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-ds-caption font-medium ${className}`}
    >
      <span aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </span>
  );
}
