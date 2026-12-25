# 動画制作ツール11件 検証・導入レポート（2026-12-25）

X投稿（Codex研究ラボ）紹介15件のうち未導入11件を検証した。導入済みのHyperFrames、Remotion、Manim、Three.jsは対象外。

## 投稿のスター表示は実態と合っていたか

ほぼ合っていた。10件は実数が表示以上（投稿後の増加とみられる）。例外は openmotion で、投稿の読み取り名 `noxu-io/openmotion` は存在せず、実在は `nexu-io/openmotion`（★20,875）。

| リポジトリ | 表示★ | 実数★ | ライセンス | 判定 |
|---|---|---|---|---|
| Vincentwei1021/video-shotcraft | 28k | 28,873 | Apache-2.0 | 原本保管 |
| JuneYaooo/rea-video | 20k | 21,686 | Apache-2.0 | 原本保管 |
| kajisho5/ffmpeg-skill | 18k | 18,679 | MIT | 原則をスキル化 |
| Vincentwei1021/anything2explainer | 4.2k | 4,276 | PolyForm Noncommercial | 不要（商用不可） |
| zhuyansen/awesome-claude-video-skills | 4k | 4,249 | CC0（一覧） | カタログ要約のみ |
| latent-spaces/brag | 24k | 24,826 | MIT | 原則をスキル化 |
| nexu-io/openmotion | 20k | 20,875 | Apache-2.0 | 不要（クラウド接続既定・重複） |
| openai/skills | 30k | 30,769 | スキルごと | カタログ要約のみ（deprecated） |
| WyattBlue/auto-editor | 6.5k | 6,592 | Unlicense | 導入 |
| SYSTRAN/faster-whisper | 27k | 27,779 | MIT | 導入 |
| Zulko/moviepy | 15k | 15,416 | MIT | 導入 |

注意: スキル系7件はすべて2026年作成で数か月で数万スター。スター数は信頼性の裏付けにならない。長期実績があるのは auto-editor（2020〜）、faster-whisper（2023〜、SYSTRAN公式）、moviepy（2013〜）。

## 入れたもの

### 仕上げ系3件（~/workspace/animation-tools/finishing/、venv隔離・バージョン固定）
- auto-editor 31.13.0（Unlicense）
- faster-whisper 1.2.1（MIT）＋モデル base（145MB）・small（484MB）をHugging Faceから取得
- MoviePy 2.2.1（MIT）
- 互換性のため av==18.0.0 に固定（19.xでfaster-whisperの音声デコードが壊れる）

### カスタムスキル2件（原則のみ要約、スクリプト実行・同梱なし）
- ffmpeg_video_qc: probe→編集→check→目視検品、LUFS測定、元ファイル不上書き（ffmpeg-skill由来。無テレメトリ・無送信を文書で明示した堅い設計）
- product_launch_video: 実プロダクトを約20秒・1つの角度で見せる紹介動画（brag由来。外部送信・同梱音源は使わない）

### 原本保管
- video-shotcraft、rea-video: 精査記録とコミット固定を ~/workspace/animation-tools/skills-src2/README.md に保存。使うときにカード単位で確認する

## 入れなかったものと理由
- anything2explainer: PolyForm Noncommercialで商用利用に作者の事前許可が必要。簡易診断PR等の商用用途に使えない。既定TTS（edge-tts）は台本をMicrosoftクラウドへ送信する点も注意
- openmotion（nexu-io）: Cloud MCPへのOAuth接続が既定で素材・指示がクラウド送信、生成系はBYOK。Remotion/HyperFrames導入済み環境では重複が大きい
- awesome-claude-video-skills: 746件のリンク集。セキュリティ評価は自前サイトの主張で未検証。追加導入の必然性は低い
- openai/skills: OpenAI公式だがdeprecated明示、後継はopenai/plugins。Codex向けでそのまま取り込むものなし
- video-shotcraft / rea-video の常時有効化: SNS投稿APIキー、音源DL、モデルDL、有料生成連携などスクリプト実行を委ねる形のため原本保管に留めた

## 動作確認結果（PR動画3分版v3 冒頭30秒）
- faster-whisper base: 文字起こし7.1秒。誤りが目立ち字幕には不向き（貴社→記者、簡易診断→関心団など）
- faster-whisper small: 文字起こし17.0秒。簡易診断・規模・44.3%・約2倍など正解、字幕向きの区切り。残る誤りは貴社→記者など少数。**日本語字幕はsmallが実用ライン**（3分動画で約1分半見込み）。固有名詞は initial_prompt や置換辞書の併用を推奨
- auto-editor: 既定設定ではカットなし（ナレーションの間がマージンに吸収）。margin 0.05sで30秒→27.0秒。完成動画より素材段階の粗カット向き。一部機能は有料の可能性あり（--license-key）が無音カットは無料で動作
- MoviePy: 切り出し＋カラーバー合成が動作。長尺では遅いため単純変換はffmpeg、プログラム的合成向き

## ライセンス・運用上の注意
- anything2explainer は商用不可（上記）
- video-shotcraft はRemotion本体の企業ライセンス、Freesound素材のCC条件が別途かかる
- brag同梱音楽はCC BY 4.0（スキル化では音源を使っていない）
- rea-videoのモデル重みはCC BY-SA等が別途かかる
- faster-whisper実行時は HF_HUB_DISABLE_TELEMETRY=1 でテレメトリ無効化済み
