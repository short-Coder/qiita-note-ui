# qiita-note-ui

Qiita の記事ページを **note 風の UI**（白背景・1カラム・大きめの本文・グリーンのリンク）に切り替えるブックマークレットです。
スタイルは GitHub リポジトリに置き、ブックマークレットはそれを読み込むだけなので、CSS を直して push すればブックマークレットを作り直さずに反映されます。

## 構成

```
qiita-note-ui/
├── note.css      # note風スタイル本体
├── loader.js     # CSSの適用/解除（トグル）
└── README.md
```

## セットアップ

1. GitHub に公開リポジトリ `qiita-note-ui` を作り、上の 3 ファイルを `main` ブランチに push
2. 下のブックマークレットの `YOUR_NAME` を自分の GitHub ユーザー名に置換
3. ブラウザでブックマークを新規作成し、URL 欄に貼り付け
4. Qiita の記事ページでそのブックマークをクリック → note 風に切り替わる。もう一度クリックで元に戻る

### ブックマークレット

```
javascript:(function(){var B='https://cdn.jsdelivr.net/gh/short-coder/qiita-note-ui@main/';var s=document.createElement('script');s.src=B+'loader.js';s.dataset.base=B;document.head.appendChild(s);})();
```

## なぜ raw.githubusercontent.com ではなく jsDelivr？

`raw.githubusercontent.com` は `text/plain` + `nosniff` で配信されるため、`<script>` や `<link rel=stylesheet>` として読み込めません。
jsDelivr（`cdn.jsdelivr.net/gh/ユーザー/リポジトリ@ブランチ/ファイル`）は正しい MIME タイプで配信してくれるので、GitHub を直接配信元にする用途に向いています。

## 更新が反映されないとき

jsDelivr は `@main` を数時間キャッシュします。次のいずれかで対処してください。

- パージ: `https://purge.jsdelivr.net/gh/YOUR_NAME/qiita-note-ui@main/note.css` を開く
- リリースタグやコミットハッシュで固定: `@v1.0.1` / `@abc1234`

## 見た目の調整

Qiita の内部クラス名はハッシュ化されていて変わることがあります。そのため `note.css` は `.it-MdContent`、`main`、`aside`、`h1` など比較的安定したセレクタ中心にしています。
崩れた箇所は DevTools で要素を調べ、`note.css` にルールを足してください。色は先頭の CSS 変数（`--qn-accent` など）で変えられます。

## うまく動かない場合

Qiita 側の CSP（Content-Security-Policy）が外部ドメインからのスクリプト／スタイル読み込みを拒否すると、ブックマークレットでは動きません。その場合の代替です。

- **Stylus**（ブラウザ拡張）に `note.css` の内容を貼る。`html.qn-on` の部分を `html` に置換し、適用先を `qiita.com` にする
- **Tampermonkey / Violentmonkey** で `GM_addStyle` に `note.css` を流し込む

## 免責

非公式のスタイル変更です。Qiita のDOM変更で崩れる可能性があります。
