# Style Guide — imanect Slide Template

## デザイントークン (themes/imanect.css に定義済み)

### Brand
| Name | Variable | Hex | 用途 |
| --- | --- | --- | --- |
| Deep Navy | `--ds-navy` | `#0D1B2A` | ヘッダー / 見出し / 主要テキスト |
| Calm Sky Blue | `--ds-sky` | `#4A82BF` | CTA / リンク / アクセント |

### Neutrals
| Token | Hex | 用途 |
| --- | --- | --- |
| `--ds-gray-50`  | `#F8FAFC` | 背景 |
| `--ds-gray-100` | `#F1F5F9` | ミュート背景 |
| `--ds-gray-200` | `#E2E8F0` | ボーダー |
| `--ds-gray-300` | `#CBD5E1` | 不活性要素 |
| `--ds-gray-400` | `#94A3B8` | プレースホルダー |
| `--ds-gray-500` | `#64748B` | キャプション |
| `--ds-gray-600` | `#475569` | サブテキスト |
| `--ds-gray-700` | `#334155` | 本文 |
| `--ds-gray-800` | `#1E293B` | ダークカード |
| `--ds-gray-900` | `#0F172A` | ダーク背景 |

### Semantic
| Token | Hex | 用途 |
| --- | --- | --- |
| `--ds-destructive` | `#EF4444` | エラー / 削除 / リスク |
| `--ds-success`     | `#10B981` | 成功 / 完了 / Yes |
| `--ds-warning`     | `#F59E0B` | 警告 / 注意 |
| `--ds-info`        | `#3B82F6` | 情報 / ヒント |

---

## タイポグラフィ

すべて **Noto Sans JP** (日本語・英数字とも)。Theme が Google Fonts と
ローカル `@font-face` の二段構えで読み込んでいる。

| Role | Size | Weight | 用途 |
| --- | --- | --- | --- |
| Display | 60px | 700 | title-slide の見出し / closing |
| H1 | 48px | 700 | スライド主見出し |
| H2 | 36px | 700 | スライド見出し (sky underline 付き) |
| H3 | 30px | 500 | サブセクション |
| H4 | 24px | 600 | カード見出し |
| Body Large | 18px | 400 | `lead` / 強調本文 |
| Body | 16px | 400 | 本文 |
| Body Small | 14px | 400 | キャプション / 表本文 |
| Caption | 12px | 400 | 注釈 / ページ番号 / chip |

### テキストカラー
- 見出し: `--ds-navy` (#0D1B2A)
- 本文: `--ds-gray-700` (#334155) ← 真っ黒禁止
- 補足: `--ds-gray-500` (#64748B)
- プレースホルダー: `--ds-gray-400` (#94A3B8)

---

## JA / EN 混在ルール

- 数字は **半角**: ○ `2026年` × `２０２６年`
- 単位: 全角コロン不可 (`売上：` → `売上:` または「売上は…」)
- 句読点: 日本語文中は **「、」「。」**、英語文中は **`,` `.`**
- 英単語 + 日本語の間に半角スペースを **入れない** (例: `XR技術` ○ / `XR 技術` ×)
  - ただし数字と単位の間はスペース不可 (`128,400人` ○)
  - **製品名 / 略語の前後** はスペース可で揃える (例: `Hololens 2 を採用`)
- カタカナの長音は `ー` (中黒は `・`)

---

## レイアウト原則

1. **1 スライド = 1 メッセージ**: 何を伝えるかをタイトルで一目で。
2. **箇条書きは 3–5 個** が読みやすい。7 個を超えるなら 2 スライドに分割か `cols-2`。
3. **数字は KPI カードで**: 文中に大きな数字を埋めない。`<div class="kpi">` を使う。
4. **タイトル直下に lead**: 詳細に入る前に `<p class="lead">` で要約を 1 行。
5. **Callout は 1 スライドに 1 つ** (5 種類重ね禁止)。
6. **比較は compare コンポーネント** を使う (表で比較しない方が映える)。
7. **白背景に黒文字を多用しない**: `bg-muted` / `bg-navy` / section divider で緩急を。

---

## Do / Don't

### DO
- コンポーネント class を必ず使う (`<div class="callout info">` 等)
- 色は CSS 変数 (`var(--ds-sky)`) 経由で参照
- 数値データの `style="width:NN%"` (bar chart) のみ inline style 許可
- 16:9 (1280×720) 固定
- 日本語フォント絶対: `Noto Sans JP`
- 章替えごとに `<!-- _class: section -->` を入れる

### DON'T
- inline `style="color: ..."` / `style="background: ..."` の **色指定は禁止**
- `themes/imanect.css` に無いコンポーネント class を新規発明しない
  (本当に必要ならユーザーに確認の上 theme に追加)
- `font-family` を上書きしない
- 4:3 や 16:10 に変更しない
- 絵文字を多用しない (PDF/Linux でモノクロ化することがある)。代わりに `chip` や `callout` を使う
- 1 スライドに body 16px のテキストを 200 字以上詰めない

---

## アクセシビリティ

- 本文 16px、Body Small 14px が下限。それより小さいテキストは使わない。
- コントラスト比は theme で確保済み (navy on white, white on navy)。
  カスタム配色する場合は WCAG AA (4.5:1) 以上を維持。
- リンクは underline で識別 (theme 既定)。
