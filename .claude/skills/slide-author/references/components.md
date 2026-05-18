# Components Reference — 30 patterns

すべてのコンポーネントは `themes/imanect.css` に CSS class として定義済み。
本ドキュメントは class 名・用途・コードスニペット・誤用例をまとめたもの。

> **必須前提**: `marp.config.cjs` で `html: true` が有効 (デフォルトで有効化済み)。
> なので `<div class="...">` が markdown 内で動作します。

---

## カテゴリ一覧

| カテゴリ | コンポーネント |
| --- | --- |
| Layout (7) | 01 title-slide / 02 section-divider / 03 two-column / 04 three-column / 05 sidebar-left / 06 centered / 07 full-bleed |
| Content (6) | 08 lead / 09 bullet-list / 10 numbered-steps / 11 def-list / 12 pull-quote / 13 code-block |
| Data Viz (4) | 14 kpi / 15 stat-row / 16 table / 17 inline-bar-chart |
| Callout (5) | 18 info / 19 success / 20 warning / 21 danger / 22 tip |
| Navigation (3) | 23 toc / 24 agenda / 25 breadcrumb |
| Branding (3) | 26 header / 27 footer / 28 page-number |
| Specialty (2) | 29 comparison-table / 30 closing-slide |

---

## Layout

### 01. title-slide
**用途**: デッキ冒頭。imanect ロゴ + タイトル + サブ + タグライン。
```md
<!-- _class: title -->
<!-- _paginate: false -->

<div class="brand-logo lg"></div>

# プロジェクト名
## サブタイトル

<span class="tagline">想像力で未来をつなげる</span>

<p class="mt-6"><small>2026.05.13 — Author</small></p>
```
ロゴサイズの代替: `<div class="brand-logo"></div>` (88px) / `<div class="brand-logo sm"></div>` (48px) / `<div class="brand-logo lg"></div>` (120px)。
ロゴは公式 SVG `assets/logo/imanect-icon.svg` を `mask-image` 経由で参照しており、`background-color` で `--ds-ink` / 白 などトークン色に塗り分けられます。暗色背景のスライドでは自動で白ストロークになります。
細いアクセントだけにしたい場合は `<div class="accent-bar"></div>` も使えます。

### 02. section-divider
**用途**: 章替え。大きな章番号で視覚的に区切る。
```md
<!-- _class: section -->
<!-- _paginate: false -->

<div class="section-no">02</div>

# Market

## マーケットサイズと成長
```

### 03. two-column (50/50)
```md
<div class="cols-2">
<div>

### 左カラム
本文

</div>
<div>

### 右カラム
本文

</div>
</div>
```
※ `<div>` の前後に空行を入れること。これがないと markdown が解釈されない。

### 04. three-column
```md
<div class="cols-3">
<div>

#### A

</div>
<div>

#### B

</div>
<div>

#### C

</div>
</div>
```

### 05. sidebar-left (30/70) / sidebar-right (70/30)
```md
<div class="cols-30-70">
<div>

<span class="chip sky">CHAPTER 1</span>

### 章タイトル

</div>
<div>

メイン本文。詳細はこちら側に。

</div>
</div>
```
逆比は `<div class="cols-70-30">`。

### 06. centered
```md
<!-- _class: centered -->

## 中央寄せの見出し

<div class="lead text-center">一言で伝えたい時に。</div>
```

### 07. full-bleed (ヒーロー画像)
```md
<!-- _class: bleed -->

![bg](../assets/images/hero.jpg)

<div class="bleed-overlay">

# Demo

<p>画像の上にオーバーレイテキスト。</p>

</div>
```
画像が無い時の暫定: `<!-- _backgroundColor: #14283D -->` で単色背景。

---

## Content

### 08. lead-paragraph
スライド冒頭で要約。body-large + gray-600。
```md
<p class="lead">このスライドが伝えたい核心を一行で。</p>
```

### 09. bullet-list
通常の `ul` で OK。マーカーが sky 色になる。
```md
- 一つ目
- 二つ目
- 三つ目
```

### 10. numbered-steps
```md
<ol class="steps">
  <li><strong>要件定義</strong> — ヒアリング</li>
  <li><strong>設計</strong> — UI / アーキ</li>
  <li><strong>実装</strong> — スプリント</li>
</ol>
```
横並びは `<ol class="steps horizontal">`。

### 11. definition-list
```md
<dl class="defs">
  <dt>XR</dt>
  <dd>Extended Reality. VR/AR/MR の総称。</dd>
  <dt>SLO</dt>
  <dd>サービス品質目標値。</dd>
</dl>
```

### 12. pull-quote
```md
<blockquote class="pull">
想像力で未来をつなげる。
<span class="attr">imanect tagline</span>
</blockquote>
```

### 13. code-block
```md
\`\`\`typescript
async function syncPose(id: string): Promise<Pose> {
  return await xrDevice(id).fetchPose();
}
\`\`\`

<div class="code-cap">listing 1 — pose sync</div>
```

---

## Data Viz

### 14. kpi (単独カード)
```md
<div class="kpi">
  <div class="kpi-label">MAU</div>
  <span class="kpi-value">128,400<span class="kpi-unit">人</span></span>
  <span class="kpi-delta up">▲ 18.2%</span>
</div>
```
delta バリアント: `up` / `down` / `flat`。Accent 版: `<div class="kpi accent">` (navy 背景)。

### 15. stat-row (KPI を 3–4 つ並べる)
```md
<div class="stat-row">
  <div class="kpi">…</div>
  <div class="kpi">…</div>
  <div class="kpi">…</div>
</div>
```

### 16. table
標準の markdown table で OK。theme が自動で navy ヘッダー + zebra に。
```md
| 項目 | Q1 | Q2 |
| --- | --: | --: |
| 売上 | 82 | 96 |
```

### 17. inline-bar-chart
```md
<div class="bars">
  <div class="bar">
    <span class="bar-label">XR</span>
    <span class="bar-track"><span class="bar-fill" style="width:72%"></span></span>
    <span class="bar-value">72%</span>
  </div>
</div>
```
※ `style="width:NN%"` だけは許容 (数値データのため)。色は触らない。

---

## Callout (18–22)

```md
<div class="callout info">
<div><strong class="callout-title">Info</strong>補足情報のテキスト。</div>
</div>

<div class="callout success">…</div>
<div class="callout warning">…</div>
<div class="callout danger">…</div>
<div class="callout tip">…</div>
```
バリアント class: `info` / `success` / `warning` / `danger` / `tip`。

---

## Navigation

### 23. toc (Table of contents)
```md
<div class="toc">
  <div class="toc-item"><span class="toc-title">背景と課題</span><span class="toc-page">p.3</span></div>
  <div class="toc-item"><span class="toc-title">ソリューション</span><span class="toc-page">p.8</span></div>
</div>
```
左に自動連番 (decimal-leading-zero)。

### 24. agenda (current highlight)
```md
<ol class="agenda">
  <li class="done">背景</li>
  <li class="current">ソリューション</li>
  <li>効果</li>
</ol>
```
status class: `done` / `current` / (なし=未完)。

### 25. breadcrumb
```md
<nav class="crumb">
  <span>Product</span>
  <span>XR Platform</span>
  <span class="current">Avatar Sync</span>
</nav>
```

---

## Branding chrome

### 26. header / 27. footer (デッキ全体)
front-matter に書く:
```yaml
header: 'imanect'
footer: '想像力で未来をつなげる / Confidential'
```
特定スライドだけ変更: `<!-- _header: 'Section 2' -->`。

### 28. page-number
front-matter `paginate: true` を有効化するだけ。
ページごとに非表示にしたい場合は `<!-- _paginate: false -->`。

---

## Specialty

### 29. comparison-table
```md
<div class="compare">
<div>

#### 従来手法
- <span class="no">問題点</span>
- <span class="yes">良い点</span>

</div>
<div class="accent">

#### imanect ソリューション
- <span class="yes">解決</span>
- <span class="yes">優位性</span>

</div>
</div>
```
`accent` 側がブランドカラーで強調される。各 `<li>` には `yes` か `no` の class を必ず付ける。

### 30. closing-slide
```md
<!-- _class: closing -->
<!-- _paginate: false -->

# Thank you

<p>ご質問・ディスカッション歓迎です</p>

<div class="contact">contact@imanect.co.jp · imanect.co.jp</div>
```

---

## Extra utilities

| Class | 用途 |
| --- | --- |
| `.chip` `.chip.sky` `.chip.navy` `.chip.success` `.chip.warning` | 小タグ |
| `.btn` `.btn.outline` | CTA リンクボタン |
| `.wordmark` | imanect ロゴ表記 (mark + テキスト)。`<span class="wordmark"><span class="mark"></span>imanect</span>` |
| `.brand-logo` `.brand-logo.sm` `.brand-logo.lg` | ロゴマーク単体。`<div class="brand-logo lg"></div>` |
| `.text-center` `.text-right` `.text-muted` `.text-navy` `.text-sky` | 軽量ユーティリティ |
| `.mt-0` `.mt-2` `.mt-4` `.mt-6` | 上マージン |
| `.bg-muted` `.bg-navy` (スライド単位) | `<!-- _class: bg-muted -->` で背景切替 |
