---
name: slide-author
description: Author imanect-branded Marp slide decks. Use when the user asks to create, edit, restructure, or extend a slide deck, presentation, pitch deck, deck outline, またはプレゼン資料 (Japanese OK). Also activate when modifying any .md file under slides/ or examples/ in this repository. Outputs Marp markdown using the imanect theme components.
---

# slide-author

このリポジトリで Marp スライドを書く時の作業手順とリファレンス集です。
imanect のデザインシステム (Deep Navy / Calm Sky / Noto Sans JP) に忠実な
高品質スライドを、毎回同じ品質で生成することがミッションです。

## ワークフロー (5 ステップ)

1. **意図を確認する** — 何のスライドか、聴衆、長さ (枚数)、JA/EN 言語、納品形式 (HTML/PDF/PPTX) を、足りなければ 1–2 問だけ確認。
2. **アウトラインを設計する** — 5–20 枚のスライド骨子を作る。「title → agenda → セクション分割 → 各セクション本体 → CTA / closing」が基本形。
3. **コンポーネントを選ぶ** — 各スライドで使うコンポーネントを `references/components.md` から選定する。1 枚に詰め込みすぎないこと (KPI 4 枚 + 補足 callout 1 枚など)。
4. **Marp markdown を書く** — `slides/<deck>.md` を新規作成 or 既存編集。front-matter は `references/marp-cheatsheet.md` のテンプレを必ず使う。
5. **検証** — 書いたら `npm run dev` でプレビュー or `npm run build:pdf` で PDF を確認する旨をユーザーに伝える。

## ファイル配置

- 新規デッキ: `slides/<英小文字ハイフン>.md` (例 `slides/q2-review.md`)
- 実験用 / 見本 / レビュー用: `examples/<name>.md`
- スターター: `slides/starter.md` を **複製してから** 編集 (テンプレを直接破壊しない)

## このスキルでやること / やらないこと

**やる:**
- imanect theme と 30 components を使ったスライド執筆
- 既存スライドの再構成・要約・拡張
- アウトライン提案
- 完成スライドのレビュー (構造・トークン外れ・冗長な inline style 検出)

**やらない:**
- 新しい色・フォント・コンポーネントを追加する (デザインシステム外)。
  どうしても必要なら必ずユーザーに承認を取ってから `themes/imanect.css` を編集する。
- HTML を inline style まみれにする。常にコンポーネント class を使う。
- 4:3 / 16:10 へのアスペクト変更 (16:9 固定)。

## リファレンス

詳細は次のファイルを参照すること:

- `references/components.md` — 30 コンポーネントのコードスニペット
- `references/style-guide.md` — トークン、タイポ、JA-EN 混在ルール、Do/Don't
- `references/marp-cheatsheet.md` — front-matter / per-slide directive / 画像構文

例として:

- `examples/minimal-deck.md` — 5 枚の最小構成
- `examples/full-featured-deck.md` — 15 枚で全カテゴリを実演

## チェックリスト (デッキ完成前の最終確認)

- [ ] front-matter に `marp: true`, `theme: imanect`, `paginate: true` がある
- [ ] 1 枚目は `<!-- _class: title -->` で `_paginate: false`
- [ ] 章替えごとに `<!-- _class: section -->` でセクション divider
- [ ] 最終ページは `<!-- _class: closing -->`
- [ ] inline `style="..."` は最小限 (棒グラフの `width:` などの数値以外は禁止)
- [ ] 新しい hex color を直書きしていない (必ず CSS 変数か既存コンポーネント経由)
- [ ] 1 枚に文字を詰め込みすぎていない (本文は箇条書き 5–7 項目程度まで)
- [ ] 数字は半角、句読点は全角 (混在しないこと)
