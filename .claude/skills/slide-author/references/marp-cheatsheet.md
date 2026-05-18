# Marp Cheatsheet

## 必須 front-matter テンプレート

新規デッキは必ずこのブロックで始めること:

```yaml
---
marp: true
theme: imanect
paginate: true
header: 'imanect / <Section Name>'
footer: '想像力で未来をつなげる / Confidential'
math: katex
---
```

- `theme: imanect` ← 必須。これが無いと素の Marp になる。
- `paginate: true` ← ページ番号を右下に表示。
- `header` / `footer` は省略可。Confidential 表示が要らないデッキは外す。
- `math: katex` ← 数式が要らなくても害は無し。プロジェクトデフォルトとして有効化推奨。

## スライド区切り

スライドは `---` (空行で挟まれた 3 ハイフン) で区切る。

```md
# Slide 1

content

---

# Slide 2

content
```

## Per-slide directives (スライド単体に適用)

| Directive | 例 | 効果 |
| --- | --- | --- |
| `<!-- _class: NAME -->` | `<!-- _class: title -->` | スライドに class を付与 (theme の `section.title` 等が当たる) |
| `<!-- _paginate: false -->` | title / closing で | ページ番号を非表示 |
| `<!-- _header: 'X' -->` | `<!-- _header: 'AGENDA' -->` | このスライドだけヘッダー差し替え |
| `<!-- _footer: '' -->` | | このスライドだけフッター差し替え |
| `<!-- _backgroundColor: #14283D -->` | bleed と組み合わせ | 単色背景 |
| `<!-- _color: white -->` | | テキスト色 |

`_class` は **複数のクラスを書ける**: `<!-- _class: "centered bg-muted" -->`。

## 利用可能な _class 値 (theme で定義済み)

- `title` — タイトルスライド (グラデーション navy 背景)
- `section` — 章扉
- `centered` — 中央寄せ
- `bleed` — フルブリード画像用
- `closing` — クロージング
- `bg-muted` — 薄グレー背景
- `bg-navy` — navy 背景

## 画像

### 通常画像
```md
![代替テキスト](../assets/images/diagram.png)
```
※ 画像のパスは **そのデッキの .md ファイルから見た相対パス**。
`slides/foo.md` から `assets/images/x.png` を参照するなら `../assets/images/x.png`。

### 背景画像 (Marp 固有)
```md
![bg](../assets/images/hero.jpg)
![bg right:40%](../assets/images/side.jpg)
![bg fit](../assets/images/diagram.svg)
![bg cover blur:8px brightness:0.6](../assets/images/atmosphere.jpg)
```
- `bg` → スライド全体の背景
- `bg right:40%` → スライド右 40% に画像、左に通常コンテンツ
- `fit` / `cover` / `contain` / `blur:Npx` / `brightness:N` などのモディファイア対応

PDF/PPTX 出力時、ローカルファイルは `--allow-local-files` が必要 (config で有効化済)。

## HTML

`html: true` (config で有効化済) のため `<div class="...">` などを直接書ける。
ただし以下はトラブルの元なので避ける:

- markdown と HTML が混在するブロックでは、`<div>` と中身の間に **空行を入れる**
- `<style>` タグはスライド単位の上書きに使える (`<style scoped>`) が、極力使わない

## 1 スライドだけのスコープ CSS

どうしても必要なときのみ使う最終手段:

```md
<style scoped>
section { background: var(--ds-gray-50); }
</style>
```
本来は `<!-- _class: bg-muted -->` で済むので、まずそちらを検討。

## ビルドコマンド

| コマンド | 出力 |
| --- | --- |
| `npm run dev` | localhost ライブプレビュー (slides/) |
| `npm run build:html` | `dist/*.html` |
| `npm run build:pdf` | `dist/*.pdf` (PDF。要 `--allow-local-files`) |
| `npm run build:pptx` | `dist/*.pptx` |
| `npm run build:examples` | `dist/examples/*.pdf` |

## トラブルシューティング

| 症状 | 原因 / 対策 |
| --- | --- |
| 日本語が□に化ける (PDF) | `--allow-local-files` が無効 → config 再確認。または `npm run setup:fonts` でローカル化 |
| `<div>` がそのまま文字列で出る | `html: true` 未設定。`marp.config.cjs` を確認 |
| callout の背景色が PDF で消える | `-webkit-print-color-adjust: exact` が section に効いているか確認 (theme に記述済) |
| ページ番号が出ない | front-matter に `paginate: true` が無い |
| ヘッダー / フッターが出ない | front-matter `header:` `footer:` が無い、または `_header: ''` でクリアされている |
| 章扉だけページ番号を消したい | `<!-- _paginate: false -->` を該当スライドに |
