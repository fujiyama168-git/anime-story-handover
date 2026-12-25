# モーションデザイン原則

LottieFiles公式 motion-design-skill（MIT、原本は `~/workspace/animation-tools/skills-src/motion-design-skill/`）の原則を、LP・業務システムUI・動画向けに要約したもの。詳細は原本の `skills/motion-design/` を参照する。Creator MCPはデータ送信と料金条件が未確認のため接続しない。

- 動きには役割を持たせる。状態変化の説明、注意の誘導、操作結果のフィードバックのどれかを担わない装飾アニメーションは削る。

- イージングは原則 ease-out（速く始まって静かに止まる）。画面への登場は ease-out、退場は ease-in、画面内移動は ease-in-out。リニアは回転や進捗など一定速度が意味を持つ場合だけ。

- 時間の目安: UIのマイクロインタラクションは100〜300ms、画面遷移は300〜500ms。スマホでは短めに。500msを超えるUIアニメーションは操作を遅く感じさせる。

- 予備動作と行き過ぎ（anticipation / overshoot）は控えめに。業務システムのような実務UIでは跳ねる動きを避け、信頼感のある減衰にする。PR動画の演出では強めてよい。

- 複数要素は同時ではなく少しずらして（stagger 30〜80ms）出す。読み順に沿ってずらすと視線誘導になる。

- 変形の起点（transform-origin）を操作した場所に合わせる。メニューやポップオーバーは押したボタンから開くように見せる。

- 文字アニメーションは可読性を最優先する。字幕・出典・画面文字が重ならないこと、枠からはみ出さないことを静止画で確認する。

- `prefers-reduced-motion` を尊重し、動きを減らす設定ではアニメーションを無効化または短縮する。

- 実装ライブラリは `~/workspace/animation-tools/web-libs/` にバージョン固定済み。ReactなしならGSAP（ScrollTrigger含め商用無料、独自ライセンス）かAnime.js、ReactならMotion。3Dはthree.js / React Three Fiber（重いので必要な場面だけ）。
