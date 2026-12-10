/**
 * 『ギルドマスターは眠れない』サポートフォーム用 Google Apps Script
 *
 * 使い方:
 * 1. 記録用の Google スプレッドシートを作成し、「拡張機能」>「Apps Script」を開く
 * 2. このコードを貼り付けて保存する
 * 3. ADMIN_EMAIL（および必要に応じて SHEET_NAME）を設定する
 * 4. 「デプロイ」>「新しいデプロイ」から「ウェブアプリ」として公開する
 *    - 実行ユーザー: 自分
 *    - アクセスできるユーザー: 全員
 * 5. 発行されたウェブアプリ URL を sleepless-guild/support/index.html の GAS_URL に設定する
 */

const ADMIN_EMAIL = 'atelier.yofukashi@gmail.com';
const SPREADSHEET_ID = '1xqAsUEX_lm1orude_RaAseoaYaHL5TZhDHlyIHBCJk8';
const SHEET_NAME = 'お問い合わせ';

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Empty request body' });
    }

    const data = JSON.parse(e.postData.contents);

    // ハニーポットに値が入っている場合はスパムとして無視し、200を返す
    if (data.website && String(data.website).trim() !== '') {
      return jsonResponse({ ok: true });
    }

    const category = String(data.category || '').trim();
    const appVersion = String(data.appVersion || '').trim();
    const message = String(data.message || '').trim();
    const email = String(data.email || '').trim();
    const userAgent = String(data.userAgent || '').trim();
    const submittedAt = String(data.submittedAt || '').trim();

    if (!category || !message) {
      return jsonResponse({ ok: false, error: 'Missing required fields' });
    }

    const now = new Date();
    const timestamp = Utilities.formatDate(now, 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss');

    appendToSheet_([
      timestamp,
      category,
      appVersion,
      message,
      email,
      userAgent,
      submittedAt
    ]);

    sendNotificationMail_({
      timestamp,
      category,
      appVersion,
      message,
      email,
      userAgent
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function appendToSheet_(rowValues) {
  const ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      '受信日時 (JST)',
      '種別',
      'アプリバージョン',
      'お問い合わせ内容',
      '返信先メールアドレス',
      'User-Agent',
      '送信日時 (ISO)'
    ]);
  }

  sheet.appendRow(rowValues);
}

function sendNotificationMail_(info) {
  if (!ADMIN_EMAIL) return;

  const subject = `[ギルドマスターは眠れない] お問い合わせ: ${info.category}`;
  const bodyLines = [
    'サポートフォームから新しいお問い合わせが届きました。',
    '',
    `■ 受信日時 (JST): ${info.timestamp}`,
    `■ 種別: ${info.category}`,
    `■ アプリバージョン: ${info.appVersion || '(未入力)'}`,
    `■ 返信先メールアドレス: ${info.email || '(未入力)'}`,
    '',
    '■ お問い合わせ内容:',
    info.message,
    '',
    '---',
    `User-Agent: ${info.userAgent || '(不明)'}`
  ];

  const mailOptions = {
    to: ADMIN_EMAIL,
    subject: subject,
    body: bodyLines.join('\n')
  };

  if (info.email) {
    mailOptions.replyTo = info.email;
  }

  MailApp.sendEmail(mailOptions);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
