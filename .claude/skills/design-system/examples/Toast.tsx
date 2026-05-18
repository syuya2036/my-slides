/**
 * 契約 01: 役割を終えたらすぐに消える（3 秒で自動消去）
 * 契約 02: ユーザーを邪魔しない（モーダルではなく控えめなインライン通知）
 * 契約 05: 音量を上げない（Semantic Color はバー / アイコンに留め、背景は白基調）
 * 契約 26: 状態は色だけに依存しない（アイコン + テキストを併用）
 *
 * onMouseEnter で自動消去を一時停止し、読みきる時間を確保する。
 */

import { useEffect, useState } from "react";

type Tone = "success" | "info" | "warning" | "destructive";

type Props = {
  tone?: Tone;
  message: string;
  durationMs?: number;
  onClose: () => void;
};

const toneStyles: Record<Tone, { bar: string; label: string; icon: string }> = {
  success: { bar: "bg-ds-success", label: "成功", icon: "✓" },
  info: { bar: "bg-ds-info", label: "お知らせ", icon: "i" },
  warning: { bar: "bg-ds-warning", label: "注意", icon: "!" },
  destructive: { bar: "bg-ds-destructive", label: "エラー", icon: "×" },
};

export function Toast({ tone = "success", message, durationMs = 3000, onClose }: Props) {
  const [paused, setPaused] = useState(false);
  const { bar, label, icon } = toneStyles[tone];

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(onClose, durationMs);
    return () => clearTimeout(id);
  }, [paused, durationMs, onClose]);

  return (
    <div
      // 契約 24: 緊急性の高いものだけ assertive にする
      role={tone === "destructive" ? "alert" : "status"}
      aria-live={tone === "destructive" ? "assertive" : "polite"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex max-w-sm items-start gap-3 overflow-hidden rounded-md border border-gray-200 bg-white shadow-md"
    >
      <span aria-hidden="true" className={`w-1 self-stretch ${bar}`} />
      <div className="flex-1 py-3 pr-4">
        <p className="text-ds-body-sm text-gray-500">
          <span aria-hidden="true" className="mr-1">
            {icon}
          </span>
          {label}
        </p>
        <p className="mt-0.5 text-ds-body text-gray-700">{message}</p>
      </div>
    </div>
  );
}
