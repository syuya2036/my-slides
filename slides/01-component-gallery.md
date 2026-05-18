---
marp: true
theme: imanect
paginate: true
header: 'imanect / Component Gallery'
footer: '30 components reference'
---

<!-- _class: title -->
<!-- _paginate: false -->

<div class="brand-logo lg"></div>

# Component Gallery
## 30 components の見本市

<span class="tagline">imanect Slide Template v0.1</span>

---

## 01. Title slide / 02. Section divider / 30. Closing

<p class="lead">スライド全体を切り替える 3 つのレイアウト。デッキの最初・章間・最後に置きます。</p>

<div class="cols-3 mt-4">
<div>

#### 01. Title
`<!-- _class: title -->`
1 枚目のヒーロー。ロゴ・タイトル・タグライン。

</div>
<div>

#### 02. Section
`<!-- _class: section -->`
章番号 + 大見出し。チャプター切れ目に。

</div>
<div>

#### 30. Closing
`<!-- _class: closing -->`
連絡先・締めのメッセージ。

</div>
</div>

---

<!-- _class: section -->
<!-- _paginate: false -->

<div class="section-no">02</div>

# Section divider

## チャプターの切れ目を明確に

---

## 03. Two-column / 04. Three-column

<div class="cols-2">
<div>

### 左カラム
本文がここに入ります。50/50 の均等分割。

</div>
<div>

### 右カラム
画像 / 図 / コードを並べるのに最適。

</div>
</div>

<div class="cols-3 mt-4">
<div>

#### A
3 カラム

</div>
<div>

#### B
33/33/33

</div>
<div>

#### C
均等分割

</div>
</div>

---

## 05. Sidebar layouts (30/70)

<div class="cols-30-70">
<div>

<span class="chip sky">SIDEBAR</span>

左側に小さな見出し、右側にメイン本文。

</div>
<div>

### 概要見出し

説明本文がここに入ります。サイドバーで章番号 / カテゴリを示し、右側で詳細を展開するパターンに使います。比率は `30/70` または `70/30` を使えます。

- 箇条書き
- もう一つ
- 三つめ

</div>
</div>

---

<!-- _class: centered -->

## 06. Centered

### 重要な一言をフォーカスして見せたい時に。

<div class="lead text-center mt-4">スライド全体を中央寄せ。決め台詞や引用に使います。</div>

---

<!-- _class: bleed -->
<!-- _backgroundColor: #1E3A5F -->

<div class="bleed-overlay">

# 07. Full-bleed

ヒーロー画像 / 全面背景 + 下部にオーバーレイテキスト。`![bg](path/to/image.jpg)` と組み合わせて使用。

</div>

---

## 08. Lead paragraph / 09. Bullet list

<p class="lead">リード文は本文より一段大きく、本文より一段薄いグレーで表示されます。スライド冒頭で「何のスライドか」を一行で要約します。</p>

- ブレットには ink color のダッシュマーカー
- 二つ目の項目
- 三つ目の項目で、もう少し長めの文章でも改行が綺麗に揃います

---

## 10. Numbered steps

<ol class="steps">
  <li><strong>要件定義</strong> — ステークホルダーへのヒアリングと業務フロー整理</li>
  <li><strong>設計</strong> — UI 設計とアーキテクチャ設計を並行で実施</li>
  <li><strong>実装</strong> — スプリント単位で 2 週間サイクル</li>
  <li><strong>リリース</strong> — 段階的にロールアウトし KPI を計測</li>
</ol>

---

## 10b. Horizontal steps

<ol class="steps horizontal">
  <li><strong>Plan</strong><br><small>計画</small></li>
  <li><strong>Build</strong><br><small>構築</small></li>
  <li><strong>Test</strong><br><small>検証</small></li>
  <li><strong>Ship</strong><br><small>リリース</small></li>
</ol>

---

## 11. Definition list

<dl class="defs">
  <dt>XR</dt>
  <dd>Extended Reality. VR/AR/MR を包含する用語。</dd>
  <dt>AI Agent</dt>
  <dd>自律的にタスクを計画・実行する AI システム。</dd>
  <dt>SLO</dt>
  <dd>Service Level Objective — サービス品質の目標値。</dd>
</dl>

---

## 12. Pull quote

<blockquote class="pull">
想像力で未来をつなげる。
<span class="attr">imanect tagline</span>
</blockquote>

---

## 13. Code block

```typescript
// アバター位置を Hololens から取得して同期する
async function syncAvatarPose(deviceId: string): Promise<Pose> {
  const pose = await xrDevice(deviceId).fetchPose();
  await broker.publish(`/poses/${deviceId}`, pose);
  return pose;
}
```

<div class="code-cap">listing 1 — XR pose sync</div>

---

## 14. KPI card / 15. Stat row

<div class="stat-row">
  <div class="kpi">
    <div class="kpi-label">MAU</div>
    <span class="kpi-value">128,400<span class="kpi-unit">人</span></span>
    <span class="kpi-delta up">▲ 18.2%</span>
  </div>
  <div class="kpi">
    <div class="kpi-label">ARR</div>
    <span class="kpi-value">¥1.42<span class="kpi-unit">億</span></span>
    <span class="kpi-delta up">▲ 32.0%</span>
  </div>
  <div class="kpi">
    <div class="kpi-label">NPS</div>
    <span class="kpi-value">+42</span>
    <span class="kpi-delta flat">→ ±0</span>
  </div>
  <div class="kpi accent">
    <div class="kpi-label">Churn</div>
    <span class="kpi-value">1.8<span class="kpi-unit">%</span></span>
    <span class="kpi-delta down">▼ 0.4pt</span>
  </div>
</div>

---

## 16. Branded table

<p class="lead">マークダウンの標準テーブル記法。内容に合わせて自然幅で表示されます。</p>

| 項目 | Q1 | Q2 | Q3 | Q4 (予測) | YoY |
| --- | --: | --: | --: | --: | --: |
| 売上 (百万円) | 82 | 96 | 112 | 134 | +63% |
| 粗利率 | 41% | 43% | 44% | 46% | +5pt |
| 解約率 | 2.1% | 1.9% | 1.8% | 1.6% | −0.5pt |
| 従業員数 | 24 | 28 | 31 | 35 | +46% |

---

## 17. Inline bar chart

<div class="bars">
  <div class="bar"><span class="bar-label">XR Solutions</span><span class="bar-track"><span class="bar-fill" style="width:72%"></span></span><span class="bar-value">72%</span></div>
  <div class="bar"><span class="bar-label">AI Agents</span><span class="bar-track"><span class="bar-fill" style="width:58%"></span></span><span class="bar-value">58%</span></div>
  <div class="bar"><span class="bar-label">Contract Dev</span><span class="bar-track"><span class="bar-fill" style="width:34%"></span></span><span class="bar-value">34%</span></div>
  <div class="bar"><span class="bar-label">Research</span><span class="bar-track"><span class="bar-fill" style="width:21%"></span></span><span class="bar-value">21%</span></div>
</div>

---

## 18-22. Callouts

<div class="callout info">
<div><strong class="callout-title">Info</strong>補足情報。左罫線と大文字ラベルで意味を伝える。</div>
</div>

<div class="callout success">
<div><strong class="callout-title">Success</strong>成功・達成・チェックを示すときに使います。</div>
</div>

<div class="callout warning">
<div><strong class="callout-title">Warning</strong>注意喚起。読み手の確認が必要な事項。</div>
</div>

<div class="callout danger">
<div><strong class="callout-title">Risk</strong>リスク・エラー・避けるべき選択肢。</div>
</div>

<div class="callout tip">
<div><strong class="callout-title">Pro tip</strong>覚えておくと便利な小ネタやベストプラクティス。</div>
</div>

---

## 23. Table of contents

<div class="toc">
  <div class="toc-item"><span class="toc-title">背景と課題</span><span class="toc-page">p.3</span></div>
  <div class="toc-item"><span class="toc-title">提案するソリューション</span><span class="toc-page">p.8</span></div>
  <div class="toc-item"><span class="toc-title">導入効果と KPI</span><span class="toc-page">p.14</span></div>
  <div class="toc-item"><span class="toc-title">ロードマップ</span><span class="toc-page">p.19</span></div>
  <div class="toc-item"><span class="toc-title">ネクストステップ</span><span class="toc-page">p.22</span></div>
</div>

---

## 24. Agenda (current highlight)

<ol class="agenda">
  <li class="done">背景と課題</li>
  <li class="done">提案するソリューション</li>
  <li class="current">導入効果と KPI</li>
  <li>ロードマップ</li>
  <li>ネクストステップ</li>
</ol>

---

## 25. Breadcrumb

<nav class="crumb">
  <span>Product</span>
  <span>XR Platform</span>
  <span class="current">Avatar Sync</span>
</nav>

### Avatar Sync の設計概要

breadcrumb はスライド上部に置き、現在地を明示します。

---

<!-- _header: 'imanect / 26. Header demo' -->

## 26-28. Header / Footer / Page number

- 26: `header:` front-matter または `<!-- _header: '...' -->`
- 27: `footer:` front-matter
- 28: `paginate: true` を有効化すると右下にページ番号

このスライドのヘッダーには公式アイコンの小マークが左上に表示されます。

---

## 29. Comparison table

<div class="compare">
<div>

#### 従来手法

- <span class="no">手作業による集計</span>
- <span class="no">部門ごとに分断</span>
- <span class="yes">既存システムを継続利用</span>
- <span class="no">リアルタイム性なし</span>

</div>
<div class="accent">

#### imanect ソリューション

- <span class="yes">自動化されたパイプライン</span>
- <span class="yes">統合ダッシュボード</span>
- <span class="yes">既存システムと連携</span>
- <span class="yes">リアルタイム可視化</span>

</div>
</div>

---

## Extras: chips / buttons / wordmark

<p>
  <span class="chip">DEFAULT</span>
  <span class="chip sky">SKY</span>
  <span class="chip navy">NAVY</span>
  <span class="chip success">SUCCESS</span>
  <span class="chip warning">WARNING</span>
</p>

<p class="mt-4">
  <a class="btn" href="#">Primary CTA</a>
  <a class="btn outline" href="#">Secondary</a>
</p>

<p class="mt-4">
  <span class="wordmark"><span class="mark"></span>imanect</span>
</p>

---

<!-- _class: closing -->
<!-- _paginate: false -->

# Component Gallery 完

<p>30 components × imanect デザインシステム</p>

<div class="contact">imanect.co.jp</div>
