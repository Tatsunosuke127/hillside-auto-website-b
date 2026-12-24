# Hillside Auto Website B — 作業ルール

## 作業を始める前に（必ず）

このフォルダは、複数の場所から編集されます（会社PCのこのフォルダ、クラウド上の作業）。
編集の前に、必ず最新の状態を取り込んでください。

1. `git pull`
2. 取り込みに失敗した場合は、編集を始めずにユーザーへ報告する

取り込まずに編集して公開すると、他の場所で入れた変更が消えるか、反映に失敗します。

## デプロイフロー（重要）

このフォルダ（`hillside-auto-website-b`）は **本番公開中** のサイトです。
変更の種類によって、公開の進め方が違います。

### A. そのまま公開してよい変更

誤字・脱字の修正、数字や日付の訂正、リンク切れの修正、ユーザーが文面まで指定した変更。
依頼を受けたら、毎回以下を**自動で**実行してください。

1. `git pull`
2. このフォルダ内のファイルを編集
3. `git add -A`
4. `git commit -m "<変更内容>"`
5. `git push`
6. ユーザーに「1〜2分後に https://www.hillside-auto.com に反映されます」と伝える

### B. 公開前に必ず確認を取る変更

内容の改善にあたる変更すべて。文章の書き足し・書き換え、構成やデザインの変更、
ボタンや案内の追加、新しいページの追加が該当します。

1. 変更案（文面と、どこに入るか）をユーザーに見せる
2. ユーザーの承認を得る
3. 承認後に A の手順で公開する
4. 公開後、本番の表示を確認して報告する

判断基準は「見に来た人をいかに新規顧客にできるか」。
A か B か迷う場合は、B として扱ってください。

買取ページ（`kaitori.html`・`sell-your-car.html`）の加筆は、着手する前に相談してください。

## 変えてはいけないもの

- **`vercel.json` の転送設定は削除しない。**
  `.html` を省いた住所（例 `/shaken`）と、旧サイトの `/info`・`/sale` を今のページへ転送しています。
  Google の検索結果に残っている古い住所の受け皿です。
  （旧サイトの `/news` は、近いページがないため意図的に転送していません）
- **`.jp` の住所は書かない。** ページ内のリンク、canonical、サイトマップ、OGP はすべて
  `https://www.hillside-auto.com/` で統一しています。
- **`.vercelignore` は削除しない。** この `CLAUDE.md` などの社内用ファイルを、公開サイトに出さないための設定です。

## 連絡方法の扱い

LINE・電話・フォームの3つに**優劣をつけない**。
お客様が自分に一番都合の良いものを選べるように、同列に並べています。
どれか1つだけを目立たせる変更（色を変える、1つだけ大きくする、順位をつける文言）はしないでください。

- LINE: https://lin.ee/sTd3oIR
- 電話: 045-641-3307
- フォーム: `contact.html`

## 営業時間と休業日

- 営業時間は 9:00〜18:00（月〜土）、定休日は日曜・祝日
- 祝日は基本的に休み。例外的に営業する日は、事前に告知する
- 臨時のお知らせ（年末年始休業など）は `js/notice.js` で表示する。
  表示期間（`START`・`END`）と文面を書き換えて再利用できる。期間を過ぎると自動で消える
- ヘッダーの「営業中」表示（`js/site.js`）は祝日を自動判定しない。
  長期休業のときは、休業期間を `js/site.js` に追記する

## 買取ページに載せない内容（ユーザーの方針）

必要書類の一覧、自動車税の扱い、入金までの日数の目安、「高価買取」など金額に触れる表現。
追加が必要になった場合は、先にユーザーへ相談してください。

## お問い合わせフォームの仕組み

- 送信先は Google Apps Script（info@hillside-auto.com のアカウントで動く「HP問い合わせフォーム」）。
  アドレスは `js/form.js` の `GOOGLE_ENDPOINT`
- 通知は info@hillside-auto.com に届き、Google スプレッドシート「HP問い合わせ記録」に1件1行で残る
- Google への送信が失敗したときだけ、Formspree（`contact.html` の `action`）に送り直す
- `contact.html` の見えない入力欄（`name="website"`）は迷惑送信対策。削除しない
- 入力項目の `name` を変える場合は、Apps Script 側も合わせて直す必要がある。先にユーザーへ相談する

## 公開URL

- 本番: https://www.hillside-auto.com（2026年12月5日に .jp から変更。hillside-auto.com・hillside-auto.jp・www.hillside-auto.jp は www.hillside-auto.com へ308転送）
- GitHub: https://github.com/Tatsunosuke127/hillside-auto-website-b
- リモート: origin/main

## Git config

- user.email: Tatsunosuke127@users.noreply.github.com
- user.name: Tatsunosuke127

## 関連フォルダ

- `C:\Users\hillsideauto\Desktop\hillside-auto-website-c\` — 進化版の実験用（**触らない**）
- `C:\Users\hillsideauto\Desktop\hillside-auto-website\` — A版オリジナル（**触らない**）

## デザイン方針

NOT A HOTEL ARCHITECTS（https://architects.notahotel.com/）にインスパイアされた、
ミニマル・モノクロ・タイポグラフィ重視のデザイン。

- 配色: 純粋な白黒のみ
- フォント: Cormorant Garamond（英セリフ） / Noto Serif JP（和明朝） / Inter（サンセリフ）
- 画像: グレースケール、ホバーでカラーに
- 角丸・影なし
- 余白を大きく取る
