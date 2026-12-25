# アニメ物語動画 引き継ぎ書

作成: 2026-12-25（Muse）
対象: 中小企業向けセキュリティ簡易診断のPRに使う、日本風アニメの物語動画3話。
別のエージェント（Orca配下等）がこのまま制作を引き継げるように、状態・素材・ルール・未完事項をまとめたもの。

## 現在の状態

| 話 | 内容 | 主人公 | 最新版 | 状態 |
|---|---|---|---|---|
| 第1話 | 保守料を払っていたのにセキュリティは契約外だった | 50代男性社長（グレーが混じった黒髪、紺スーツ） | `anime-story-maintenance-v5-2026-12-25.mp4`（100.3秒） | 読み修正済み。完成扱い |
| 第2話 | 決済は外部サービスだったのに画面書き換えで個人情報が横流しされた | 40代女性経営者（茶色いボブ、ベージュのカーディガン） | `anime-story-ec-payment-v3-2026-12-25.mp4`（89.5秒） | 年齢統一・図解のみカット0%で再構成済み |
| 第3話 | 会社案内だけのサイトが踏み台化し、検索結果が偽ページで汚れた | 60代男性社長（白髪混じり、眼鏡、グレーの作業シャツ、町工場） | `anime-story-company-site-v3-2026-12-25.mp4`（111.3秒） | 図解のみカット約8%で再構成済み |

成果物はすべて `~/workspace/your_files/` 配下。仕様は1920×1080、30fps、H.264+AAC、約-16 LUFS。

### 完了した再構成（2026-12-25 19:42時点）
- ユーザーの指摘2点（第2話の途中キャラが若く見える／第2・3話は図解が多い）を受けて第2話v3・第3話v3を再構成済み。
- 第2話: 謝罪・締めの絵を年齢をそろえた新版（`assets2/*-v2-*.webp`）に差し替え。図解のみのカットは38カット中0（0%）。図解はキャラの場面絵を背景に残し、脇のパネルとして表示。
- 第3話: 図解のみのカットは48カット中4つ（約8%）。迷惑メール大量送信、検索結果の偽ページ、自動プログラムの巡回、偽ページが消えるまでの4か所のみ。

### 未完事項
- 動画生成の週間上限に達したため、追加の場面クリップ4本が未生成。参照画像とブリーフは各フォルダに保存済みで、上限回復後にそのまま生成できる:
  - 第2話 謝罪電話: `~/workspace/video-projects/661dcb2e-e968-5767-87e7-10cb23bfce5e/`
  - 第2話 締め: `~/workspace/video-projects/4bc28e7d-812d-50db-896b-b22508b0abfe/`
  - 第3話 メールエラーで慌てる: `~/workspace/video-projects/0f044bee-fc64-52e8-b883-5ce92271d2e8/`
  - 第3話 夜の振り返り: `~/workspace/video-projects/91aa1046-7968-5148-b837-c9753cfb2ffe/`
- 第3話「一通（いっつう）」の読みは機械判定で断定できず、ユーザーの耳確認待ち。

## プロジェクト構成

すべて `~/workspace/animation-tools/` 配下。Remotion 4.0.551 / React 19.3.1、Node v24、ffmpeg 9.1、Noto Sans CJK JP。

- `anime-story-v2/` — 第1話。`src/`（Remotionコンポジション）、`public/`（クリップ・音声）、`units*.json`（字幕・ナレーション単位）、`durations*.json`、`reading-dictionary.json`
- `anime-story-ec/` — 第2話。`assets/`（旧主人公の絵、使用禁止）、`assets2/`（女性主人公の絵。謝罪・締めは `-v2-` 付きが正）、`audio-fixed/`・`public/audio-fixed/`（読み修正済み音声）、`backup-v1/`
- `anime-story-site/` — 第3話。構成は第2話と同じ。`assets/` は旧主人公で使用禁止、`assets2/` が正
- `reading-fixes-2026-12-25.md` — 読み修正の一覧
- 生成クリップ原本: `~/workspace/video-projects/<video_id>/`（参照画像、テイク、検品フレーム、README入り）

レンダリング手順（各プロジェクト内）:
1. 静止画で事前確認: `npx remotion still src/index.ts <CompositionId> out/still.png --frame=<代表フレーム>`
2. 本レンダリング: `npx remotion render src/index.ts <CompositionId> out/<name>.mp4 --codec=h264`
3. `ffprobe` で尺・解像度・fps確認、ffmpegでコンタクトシート（4秒間隔）を抽出して目視確認

ナレーション: `tts speak --language ja --speed 125` で文単位に合成し、無音を切り詰めて文間0.14秒。読み上げ用原稿は全ひらがな（読み間違い防止）、字幕は原文のまま。効果音・BGMは生成音のみ、外部素材は使わない。

検品: faster-whisper（small、ローカル）で全編文字起こし照合。無音1秒以上（-40dB）なし。字幕・オーバーレイの重なり、枠外はみ出し、顔の切れを目視確認。

## 演出ルール（ユーザーの指摘から確定。厳守）

1. **物語を理解してから演出する。** 各台詞が物語のどの時点で、誰が、どんな感情で言うのかを場面ごとに決めてから絵と動きを作る。事故後の振り返りの台詞を穏やかな笑顔で言わせるような、感情と表情の不一致は不可。冒頭は苦い振り返り、締めは笑顔ではなく覚悟。
2. **スライド演出は不可。** 静止画をゆっくり動かすだけの演出、長いズーム・パンは禁止。カットは原則2〜3.5秒、4秒超え禁止。画面は動き続け、ナレーションの間は詰める。
3. **同じ絵を繰り返し使わない。** 場面が進むなら絵も新しく作る。
4. **キャラが画面にいる時間を基本とする。** コードアニメーションの図解は仕組み説明の要所だけに絞り、図解で間を埋めない。図解のみのカットは全体の2割以下。
5. **頭と顔は常にフレーム内に収める。** 顔が切れるクロップ、過度なズーム、オーバーレイの顔被りは不可。
6. **事例が違えば主人公も別人にする。** 同じキャラを別事例に使い回さない。
7. **同じ主人公の顔・年齢は全場面でそろえる。** 場面絵は主人公の基準画像（冒頭の絵）を参照して生成し、若返り・別人化がないか目視確認する。
8. **読み上げは全ひらがな原稿で合成する。** 蔑ろ→ないがしろ、一行→いちぎょう、一通→いっつう、放っておいた→ほうっておいた、開くと→ひらくと、骨身→ほねみ 等。字幕は原文のまま。
9. 原稿はユーザーの原文どおり。勝手に改変しない。台詞が変わったら喋るクリップも作り直す（旧台詞の音声を流さない）。

制作手順の正本: `~/workspace/custom-skills/remotion_video/SKILL.md`（上記ルール入り）

## 必要なGitリポジトリ一覧

### 必須（制作の基盤）
| リポジトリ | 用途 | 導入済みバージョン | 備考 |
|---|---|---|---|
| remotion-dev/remotion | 動画制作の基盤 | 4.0.551 | 独自ライセンス。3人以下の営利組織は商用無料（本人1人の会社は該当なし）。5.0では業務委託含む4人以上が有料判定 |
| remotion-dev/skills | Remotion公式スキル14件 | コミット固定保管 | LICENSEなし。再配布しない自己利用のみ。購入・AWSキー作成・第三者コード取り込み・検索外部送信を含む4件は承認制 |
| SYSTRAN/faster-whisper | ローカル文字起こし（検品・字幕照合） | 1.2.1（smallモデル） | 日本語はsmallが実用ライン。baseは誤りが多い |

### 仕上げ・補助（導入済み）
| リポジトリ | 用途 | バージョン |
|---|---|---|
| WyattBlue/auto-editor | 無音カット等の粗編集 | 31.13.0 |
| Zulko/moviepy | Pythonでの動画合成 | 2.2.1 |
| heygen-com/hyperframes | HTML画面をそのままMP4化する代替基盤 | 0.10.70。実行時は `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1` 必須 |

### 参照用（原本保管のみ。使う前に内容確認）
| リポジトリ | 内容 |
|---|---|
| Leonxlnx/cinetic | 演出・工程の体系 |
| alchaincyf/huashu-motion | 文字被り・はみ出し自動QA。`npx --yes` フォールバック経路は踏まない |
| alchaincyf/huashu-art-motion | 解説アニメの文法 |
| alexgreensh/anidoodle | ローンチフィルム全工程 |
| LottieFiles/motion-design-skill | モーションデザイン原則（カスタムスキル化済み） |
| Vincentwei1021/video-shotcraft | ショットカード＋Remotion演出 |
| JuneYaooo/rea-video | 参考動画のカット分析 |

原本は `~/workspace/animation-tools/skills-src/` と `skills-src2/` にコミット固定で保管。スクリプトは未実行のものを含むため、無検証で実行しないこと。

### LP・業務システム用（動画には不要だが導入済み）
greensock/GSAP 3.15.1、juliangarnier/anime 5.1.0、motiondivision/motion 15.0.3、mrdoob/three.js 0.188.0、pmndrs/react-three-fiber 9.8.2、airbnb/lottie-web 5.13.0、rive-app/rive-wasm（@rive-app/canvas 2.61.0）、motion-canvas/motion-canvas 3.17.2、ManimCommunity/manim 0.22.1。

詳細レポート: `~/workspace/your_files/animation-tools-report-2026-12-25.md`、`~/workspace/your_files/video-tools-report-2026-12-25.md`
導入目録: `~/workspace/animation-tools/README.md`
カスタムスキル: `~/workspace/custom-skills/`（remotion_video、motion_design、ffmpeg_video_qc、product_launch_video）

### 不採用（理由付き）
- anything2explainer: 商用利用に作者の事前許可が必須
- openmotion: クラウド接続で素材が外部送信される。Remotion/HyperFramesと重複
- mg-styles-15: 見本集で575MB。参照用
- Rive Editor / Lottie Creator MCP / HeyGen有料サービス: アカウント・課金・外部送信を伴う

## 原稿の所在
各話の原稿はプロジェクト内の `units*.json`（字幕単位）と読み辞書 `reading-dictionary.json` に入っている。原文はユーザー提供のもので、改変禁止。
