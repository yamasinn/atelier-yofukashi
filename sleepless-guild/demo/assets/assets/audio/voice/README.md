# ボイス アセット配置ガイド

このディレクトリには受付嬢やメンバーのボイス音声ファイル（MP3等）を配置します。
音声ファイルが未配置の状態でもアプリ・Webビルド・テストはエラーなく動作するようフェイルセーフ設計になっています。

## 再生仕様
- `SoundService.instance.playVoice('audio/voice/<filename>.mp3')` で直前のボイスを停止して再生します。
- 音量は設定画面の「サウンド > ボイス」スライダー（`voice_volume`、初期値 80%）と連動します。

## ボイス生成設定（受付嬢）
- **生成ツール**: `tool/generate_voices.py` / 台本: `tool/voice_script.json`
- **モデル**: `gemini-3.8-flash-tts`
- **受付嬢カスタムボイス ID**: `voice_gxomjychh2uk`
