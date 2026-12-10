# サポートフォーム GAS デプロイ手順

`support_form.gs` は、`/sleepless-guild/support/` からの POST リクエストを受け取り、Google スプレッドシートへの記録と管理者宛メール通知を行う Google Apps Script です。

## デプロイ手順

1. 記録用の Google スプレッドシートを新規作成します。
2. メニューの **「拡張機能」＞「Apps Script」** を開きます。
3. エディタに [`support_form.gs`](./support_form.gs) の内容を貼り付けて保存します。
   - 必要に応じて `ADMIN_EMAIL` や `SHEET_NAME` を変更してください。
4. 右上の **「デプロイ」＞「新しいデプロイ」** をクリックします。
5. 種類の選択で **「ウェブアプリ」** を選び、以下のように設定します。
   - **次のユーザーとして実行**: `自分`
   - **アクセスできるユーザー**: `全員`
6. **「デプロイ」** を押し、表示される権限承認ダイアログを許可します。
7. 発行された **ウェブアプリ URL**（`https://script.google.com/macros/s/.../exec`）をコピーします。
8. [`sleepless-guild/support/index.html`](../sleepless-guild/support/index.html) 内の以下の定数を差し替えてコミット・プッシュします。

```js
const GAS_URL = 'YOUR_GAS_WEBAPP_URL';
```

> **補足**: スクリプトを変更した後は、「デプロイ」＞「デプロイを管理」から **新しいバージョン** として再デプロイしてください。
