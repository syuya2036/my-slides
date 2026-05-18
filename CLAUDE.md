# CLAUDE.md — imanect Slide Template

このリポジトリは imanect 社内で使う Marp ベースのスライドテンプレートです。
AI エージェント (Claude Code 含む) はこのドキュメントを最初に読み、
規約に沿って高品質なスライドを生成してください。

> **タグライン**: 想像力で未来をつなげる / Imagination × Technology
> **アスペクト**: 16:9 (1280×720) 固定 — 変更禁止
> **言語**: 日本語が主、英語混在可
> **エクスポート**: HTML / PDF / PPTX

---

## クイックスタート

```bash
nvm use            # Node 20
npm install
npm run dev        # localhost ライブプレビュー
npm run build:pdf  # PDF 出力 (dist/*.pdf)
```

## ディレクトリマップ

| パス | 役割 |
| --- | --- |
| `themes/imanect.css` | Marp theme — デザイントークンと 30 コンポーネントの CSS |
| `slides/` | 本番デッキ。`starter.md` を複製して新規作成 |
| `examples/` | テンプレ実演 — `01-component-gallery.md` と `02-pitch-deck.md` |
| `assets/fonts/` | (任意) ローカル Noto Sans JP woff2。`npm run setup:fonts` で取得 |
| `assets/logo/` | imanect ロゴ SVG (暫定。差し替え可) |
| `assets/images/` | スライド用画像置き場 |
| `marp.config.cjs` | Marp CLI 設定 (`html: true`, `allowLocalFiles: true`) |
| `scripts/download-fonts.mjs` | ローカルフォント取得スクリプト |
| `.claude/skills/slide-author/` | スライド執筆スキル (AI エージェント用詳細リファレンス) |

---

## 新規デッキ作成手順

1. `slides/starter.md` を複製して `slides/<deck-name>.md` にリネーム。
2. front-matter は次の形を維持:
   ```yaml
   ---
   marp: true
   theme: imanect
   paginate: true
   header: 'imanect / <Section Name>'
   footer: '想像力で未来をつなげる / Confidential'
   ---
   ```
3. スライドは `---` で区切る (前後に空行)。
4. 1 枚目は `<!-- _class: title -->` + `<!-- _paginate: false -->`、最終ページは `<!-- _class: closing -->` + `<!-- _paginate: false -->`。
5. 章替えごとに `<!-- _class: section -->` で divider を挟む。

## ビルド / エクスポートコマンド

| コマンド | 用途 | 出力 |
| --- | --- | --- |
| `npm run dev` | watch + サーバ起動 | http://localhost:8080 |
| `npm run build:html` | HTML 出力 | `dist/*.html` |
| `npm run build:pdf` | PDF 出力 | `dist/*.pdf` |
| `npm run build:pptx` | PPTX 出力 | `dist/*.pptx` |
| `npm run build:all` | HTML + PDF + PPTX | `dist/*` |
| `npm run build:examples` | 見本デッキを PDF 化 | `dist/examples/*.pdf` |
| `npm run setup:fonts` | フォントをローカル化 | `assets/fonts/*.woff2` |
| `npm run clean` | `dist/` 削除 | — |

## スキルの呼び出し

Claude Code 上で「スライドを作って」「ピッチデッキ作成」等のトリガーで
`slide-author` スキルが自動発動します。明示呼び出しも可:

```
/skill slide-author "Q3 振り返りのスライドを 8 枚で"
```

詳細リファレンス: `.claude/skills/slide-author/`

---

## デザイントークン要約

| カテゴリ | トークン |
| --- | --- |
| Brand | navy `#0D1B2A` / sky `#4A82BF` |
| Neutrals | gray-50 `#F8FAFC` → gray-900 `#0F172A` (10 段階) |
| Semantic | destructive `#EF4444` / success `#10B981` / warning `#F59E0B` / info `#3B82F6` |
| Font | Noto Sans JP (400/500/600/700) |
| Type Scale | Display 60 / H1 48 / H2 36 / H3 30 / H4 24 / Body 16 / Caption 12 px |

完全なリスト: `.claude/skills/slide-author/references/style-guide.md`

## コンポーネントリファレンス

30 コンポーネント (layout 7 + content 6 + data viz 4 + callout 5 + nav 3 + branding 3 + specialty 2) を `themes/imanect.css` に内蔵。

完全なリスト・コードスニペット: `.claude/skills/slide-author/references/components.md`

---

## 日本語フォントについて (重要)

`marp.config.cjs` は `allowLocalFiles: true` を有効化しています。
これにより Chromium が `file://` 経由でフォントを読めるようになり、
PDF/PPTX 出力時に日本語が確実に描画されます。**この設定を外さないでください。**

ネット接続のない環境 (CI 等) では:
```bash
npm run setup:fonts
```
を一度実行すると `assets/fonts/NotoSansJP-*.woff2` が配置され、
`@font-face` の local 優先により完全オフラインで動作します。

---

## DO / DON'T

### DO
- コンポーネント class (`callout`, `kpi`, `cols-2`, `steps` 等) を使う
- 色は `var(--ds-navy)` のように CSS 変数経由で参照
- 章替えに `<!-- _class: section -->` を入れる
- 数字は半角、句読点は文脈に合わせる

### DON'T
- inline `style="color: ..."` / `style="background: ..."` の **色指定**
- 新規 hex 値を直接書く (必ずトークン経由)
- `font-family` の上書き
- 4:3 / 16:10 への変更
- 絵文字の多用 (PDF でモノクロ化する)

---

## トラブルシューティング

| 症状 | 原因 / 対策 |
| --- | --- |
| PDF で日本語が□ | `--allow-local-files` 未指定 → `package.json` の scripts 確認、または `npm run setup:fonts` |
| `<div class="...">` が文字列のまま | `html: true` が無い → `marp.config.cjs` 確認 |
| Callout 背景が PDF で白くなる | `-webkit-print-color-adjust: exact` が外れてないか CSS 確認 |
| ページ番号が出ない | front-matter `paginate: true` が無い |
| 画像が PDF に出ない | ローカルパス絶対 + `allowLocalFiles` 必要 |

---

## 既知の制限 (v0.1)

- Mermaid 図は未サポート (将来拡張)
- PPTX は各スライドが画像化される (PowerPoint 上での再編集不可)
- ダークテーマは未提供 (v0.1 はライト固定)
- ロゴ: `assets/logo/imanect-icon.svg` (公式アイコン, 二重重ね角丸矩形, stroke `#042433`) を `mask-image` 経由で参照。`background-color` でトークン色 (`--ds-ink` / 白 など) に塗り分け可能。旧 `imanect-mark.jpg` は参照しない (ファイルは互換のため保持)

## バージョン / ライセンス

- Version: 0.1.0
- License: 社内利用のみ (LICENSE 未設定)
- Theme tokens は imanect Design System に準拠
