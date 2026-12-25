# アニメーション制作ツール18件 検証・導入レポート

- 取得日: 2026-12-25
- 出典: X投稿（@okapi_fukugyo、2026-12-24）で紹介されたGitHubリポジトリ18件
- 用途前提: 簡易診断PR動画（コードアニメーション）、申込LP、業務管理システム（Cloudflare Workers）、動画・画像制作。会社は本人1人
- 検証方法: GitHub公式MCPでの読み取り、各repoのREADME・LICENSE・package.json等の精読、一部はblob除外clone。未知のスクリプトは無検証実行していない
- Muse環境: Node v24.22.1 / npm 10.9.4 / Python 3.12.3 / ffmpeg 9.1 / Noto Sans CJK JP導入済み
- 注意: `npm audit` はレジストリ側ポリシーで監査エンドポイントが使えず未実施。バージョン固定と `--ignore-scripts` で導入した

## 結論

動画制作の基盤は **Remotion**（導入・レンダリング確認済み）と **HyperFrames**（導入済み、テレメトリ無効化が条件）の2本。LP・業務システム用に **GSAP / Anime.js / Motion / three.js / React Three Fiber / Lottie / Riveランタイム / Motion Canvas** をバージョン固定で導入。**Manim** はvenv隔離で導入。スキル系は原本をコミット固定で保管し、安全な2件をカスタムスキル化した。

## 検証結果表

| # | リポジトリ | ★ | 最終コミット | ライセンス／商用 | 適合 | 導入 |
|---|---|---|---|---|---|---|
| 1 | alchaincyf/huashu-art-motion | 9,063 | 2026-12-22 | MIT（一部素材例外） | ○ 解説アニメ文法の引き出し | 原本保管（コミット固定） |
| 2 | Vincentwei1021/mg-styles-15 | 5,077 | 2026-12-23 | MIT | △ 演出見本帳 | 未導入（575MBと重く参照用） |
| 3 | alexgreensh/anidoodle | 3,387 | 2026-12-07 | Apache-2.0 | ◎ ローンチフィルム全工程 | 原本保管 |
| 4 | alchaincyf/huashu-motion | 3,856 | 2026-12-10 | MIT（一部例外） | ◎ 文字被り・はみ出し自動QA | 原本保管 |
| 5 | Leonxlnx/cinetic | 12,398 | 2026-12-19 | MIT（Remotionは別条件） | ◎ 演出・工程が体系的 | 原本保管 |
| 6 | LottieFiles/motion-design-skill | 4,998 | 2026-11-19 | MIT | ◎ LP・UIの動きの原則 | カスタムスキル化＋原本保管 |
| 7 | rive-app/rive-wasm | 1,084 | 2026-12-24 | MIT（作成側は別条件） | △ 作成にEditor＋アカウント要 | @rive-app/canvas 2.61.0 |
| 8 | airbnb/lottie-web | 33,388 | 2024-11-19 | MIT | △ 素材作成はAfter Effects前提、更新停滞 | lottie-web 5.13.0 |
| 9 | ManimCommunity/manim | 44,855 | 2026-12-25 | MIT | △ 図解・数式系、保守が重い | Manim 0.22.1（venv） |
| 10 | motion-canvas/motion-canvas | 21,627 | 2026-07-02 | MIT | ○ ただしリリースは2024-12で停滞 | @motion-canvas/core・2d 3.17.2 |
| 11 | heygen-com/hyperframes | 113,457 | 2026-12-25 | Apache-2.0 | ◎ HTML画面がそのままMP4に | hyperframes 0.10.70 |
| 12 | greensock/GSAP | 32,987 | 2026-11-04 | 独自Standard License、全プラグイン商用無料 | ◎ LP・UI・動画共通基盤 | gsap 3.15.1 |
| 13 | juliangarnier/anime | 76,471 | 2026-12-16 | MIT | ○ 軽量、依存ゼロ | animejs 5.1.0 |
| 14 | motiondivision/motion | 37,362 | 2026-12-15 | MIT | ○ React UIの定番 | motion 15.0.3 |
| 15 | pmndrs/react-three-fiber | 34,642 | 2026-12-03 | MIT | △ 3D演出時のみ | @react-three/fiber 9.8.2 |
| 16 | mrdoob/three.js | 122,568 | 2026-12-24 | MIT | △ 3D素材制作時のみ | three 0.188.0 |
| 17 | remotion-dev/remotion | 81,375 | 2026-12-24 | 独自ライセンス、3人以下は無料商用可 | ◎ 動画制作の本命 | remotion＋@remotion/cli 4.0.551 |
| 18 | remotion-dev/skills | 10,197 | 2026-12-21 | LICENSEファイルなし（本体準拠とみられる） | ○ 公式スキル14件 | カスタムスキル化＋原本保管 |

スター数と最終コミットは取得時点の実データ。#1〜#5は作成から2〜3か月の若いリポジトリで、スターは安全性の保証ではない。

## 入れたもの

場所はすべて `~/workspace/animation-tools/` 配下。目録は同フォルダの `README.md`。

- `remotion-sample/` — Remotion 4.0.551 試作プロジェクト。試作MP4レンダリング確認済み
- `hyperframes/` — HyperFrames CLI 0.10.70。実行時は `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1` 必須（CLIテレメトリが既定ONでPostHogへ送信されるため）
- `web-libs/` — gsap / animejs / motion / three / @react-three/fiber / lottie-web / @rive-app/canvas / @motion-canvas/core・2d / react・react-dom（全てバージョン固定）
- `manim/` — Manim 0.22.1 をvenv隔離（454MB）。数式のTex/MathTexを使う場合は別途TeX環境が必要
- `skills-src/` — スキル系6件の原本をblob除外・sparse cloneでコミット固定保管（huashu-art-motion c781d1a / anidoodle 4c782c8 / huashu-motion eae3d7f / cinetic 3f7836b / motion-design-skill d77a9fc / remotion-dev/skills 2d81424）。スクリプトは未実行
- カスタムスキル2件: `~/workspace/custom-skills/remotion_video/`、`~/workspace/custom-skills/motion_design/`

## 入れなかったものと理由

- **mg-styles-15** — スキルではなく見本集で、リポジトリ約575MB。プロンプト参照用として必要時に見るのが妥当
- **スキル系（#1,3,4,5）の常時有効化** — 導入＝エージェントにローカルスクリプト実行を委ねることになるため、原本保管に留め、使うときに内容確認してから使う。huashu-motionには `npx --yes` でnpmから無条件取得・実行するフォールバックがあり、その経路は踏まない
- **Rive Editor / Lottie Creator MCP / HeyGen有料サービス** — アカウント作成・課金・外部送信を伴うため未実施。Rive無料書き出しはスプラッシュ画面付きで商用LP/PRには不向き
- **Remotion公式スキルのうち4件**（license購入、saasのAWSキー作成、elementsの第三者コード取り込み、docsの検索外部送信）— 悪意ある混入は見つからなかったが、外部アクションを含むため承認制。カスタムスキルにもその旨を明記した

## 試作の結果

Remotionで簡易診断PR動画風のタイトルアニメーションを制作し、MP4をレンダリングした。

- 成果物: `~/workspace/your_files/animation-sample-remotion-2026-12-25.mp4`（10秒、1280×720、30fps、H.264、289KB、音声なし）
- 内容: タイトル表示、ホームページ58点／メール47点のスコアバーアニメーション、コード風テキスト、走査光
- 検証: 静止画で事前確認し、初稿で見つかった注記とコード行の重なり・下部はみ出しを修正。完成MP4から1秒・5秒・9秒のフレームを抽出して目視確認し、重なり・はみ出しなし
- 初回のみChrome Headless Shell（約102MB）のダウンロードで数分かかった。2回目以降は高速

## ライセンス上の注意

- **Remotion**: 独自ライセンス。個人・従業員3人以下の営利組織は商用含め無料で、本人1人なら該当しない。来る5.0では業務委託・フリーランス・創業者を含むheadcount 4人以上が有料判定になるため、体制が変わったら再判定が必要。Remotion自体の派生物の販売・貸与は禁止、動画の制作・販売は可
- **GSAP**: MITではなく独自Standard License。2025-04-30から全プラグインが商用含め無料。禁止は「コードなしで視覚的にアニメーションを作れるWebflow競合ツールの構築」のみで、本用途には触れない。著作権表示の除去は不可
- **HyperFrames**: Apache-2.0で回数・規模条件なし。ただしCLIテレメトリ既定ON（コマンド名・成否・環境情報がPostHogへ。内容やプロンプトは送らないと明記）。無効化して使う。Studio・クラウドレンダ・音声・アバターはHeyGenの有料サービスで別条件
- **Rive**: ランタイムはMITだが、.riv作成側はアカウント必須で無料書き出しはスプラッシュ付き。ランタイム既定ではWASMをCDNから取得するため、使う場合は自己ホスト設定が必要
- **Lottie**: プレイヤーはMITだがアニメーション素材自体の権利は別。lottie-web本体は2024-11から更新停滞
- **スキル系素材**: 音楽・フォント・キャラクター等に個別条件がある（huashu系の作者似姿キャラはMIT対象外、anidoodle任意サウンドパックはCC BY帰属表示必須、cinetic音楽は曲ごと確認）。素材を使う前に個別確認が必要
- **remotion-dev/skills**: LICENSEファイルがなく、再配布しない自己利用の範囲で使う
