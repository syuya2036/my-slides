# imanect Slide Template

> 想像力で未来をつなげる / Imagination × Technology

imanect 社内で使う Marp ベースのスライドテンプレート。
デザインシステム準拠の theme + 30 コンポーネント + AI エージェント向けスキル同梱。

## 60 秒で始める

```bash
nvm use && npm install
npm run dev          # ライブプレビュー (http://localhost:8080)
```

別デッキ作成は `slides/starter.md` を複製してから編集。

## エクスポート

```bash
npm run build:pdf    # dist/*.pdf
npm run build:pptx   # dist/*.pptx
npm run build:html   # dist/*.html
npm run build:all    # 3 種類まとめて
```

## デザインシステム概要

- Brand: Deep Navy `#0D1B2A` / Calm Sky `#4A82BF`
- Font: Noto Sans JP (400/500/600/700)
- 16:9 (1280×720) 固定
- 30 コンポーネント (layout / content / data viz / callout / nav / branding / specialty)

完全な仕様は [`CLAUDE.md`](./CLAUDE.md) と
[`.claude/skills/slide-author/`](./.claude/skills/slide-author/) を参照。

## デモ

- `examples/01-component-gallery.md` — 全 30 コンポーネントの陳列
- `examples/02-pitch-deck.md` — 15 枚の実践的ピッチデッキ

両方を PDF 化:
```bash
npm run build:examples
```

## AI エージェントでスライドを書く

Claude Code 上で「スライドを作って」「Q3 振り返りデッキ」等を依頼すると
`.claude/skills/slide-author` スキルが起動し、imanect 規約に沿ったデッキを生成します。

## オフライン / CI 用フォント

```bash
npm run setup:fonts  # Google Fonts から Noto Sans JP woff2 を取得
```
オンライン環境では不要 (CSS 内の Google Fonts `@import` で動作)。

## 参考ドキュメント

| ファイル | 内容 |
| --- | --- |
| `CLAUDE.md` | プロジェクト全体ガイド (まずこれを読む) |
| `.claude/skills/slide-author/SKILL.md` | スキル概要とワークフロー |
| `.claude/skills/slide-author/references/components.md` | 30 コンポーネント完全リファレンス |
| `.claude/skills/slide-author/references/style-guide.md` | トークン・タイポ・Do/Don't |
| `.claude/skills/slide-author/references/marp-cheatsheet.md` | Marp 構文早見表 |
