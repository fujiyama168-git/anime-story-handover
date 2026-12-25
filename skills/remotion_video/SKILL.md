# Remotion動画制作

- 演出の前に物語を理解する。各台詞が物語のどの時点で、誰が、どんな感情で言うのかを場面ごとに決めてから絵と動きを作る。事故後の振り返りの台詞を穏やかな笑顔で言わせるような、感情と表情の不一致は不可（2026-12-25ユーザー指摘）。
- 静止画をゆっくり動かすだけのスライド演出は不可。カットは原則2〜3.5秒（4秒超え禁止）、画面は動き続け、ナレーションの間は詰める。同じ絵を繰り返し使わない。場面が進むなら絵も新しく作る（2026-12-25ユーザー指摘）。
- キャラの頭と顔は常にフレーム内に収める。顔が切れるクロップや過度なズームは不可。オーバーレイを顔に被せない。
- 事例が違えば主人公も別人にする。同じキャラを別事例に使い回さない（2026-12-25ユーザー指摘）。
- 同じ主人公の顔・年齢は全場面でそろえる。場面絵は主人公の基準画像を参照して生成し、若返り・別人化がないか目視確認する。
- 物語動画はキャラが画面にいる時間を基本とし、コードアニメーションの図解は仕組み説明の要所だけに絞る。図解で間を埋めない（2026-12-25ユーザー指摘）。
- 読み上げは、読み間違えやすい漢字・熟語（蔑ろ、一行、骨身、折り返す等）を最初から読み上げ用だけひらがな化する。完成後にwhisper照合で同音異義と切り分け、読み間違いが残っていないか確認する。

- 作業場所は `~/workspace/animation-tools/remotion-sample/` を雛形にする。Remotion 4.0.551、React 19.3.1 でバージョン固定済み、レンダリング確認済み（2026-12-25）。

- ライセンスは独自ライセンス（非OSS）。個人・従業員3人以下の営利組織は商用含め無料。4人以上（5.0では業務委託・フリーランス・創業者を含むheadcount 4人以上）になったら有料Company Licenseの判定が必要。Remotion自体の派生物の販売・貸与は禁止、動画の制作・販売は可。

- 描画はフレーム駆動で書く。`useCurrentFrame`、`interpolate`、`spring` を使い、CSSアニメーションや時間駆動ライブラリ（GSAP、Anime.js、Motion）に依存しない。

- 日本語フォントは `'Noto Sans CJK JP'` を指定する（VMに導入済み）。

- レンダリング前に必ず静止画で確認する: `npx remotion still src/index.ts <CompositionId> out/still.png --frame=<代表フレーム>`。文字の重なり、枠からのはみ出し、字幕・出典表示との競合を目視確認してから本レンダリングする。

- 本レンダリング: `npx remotion render src/index.ts <CompositionId> out/<name>.mp4 --codec=h264`。完了後は `ffprobe` で尺・解像度・fpsを確認し、ffmpegで数フレーム抽出して再度目視確認する。

- 初回レンダリングはChrome Headless Shell（約102MB）のダウンロードが走り数分かかる。2回目以降はキャッシュで速い。

- 公式スキル集の原本は `~/workspace/animation-tools/skills-src/skills/skills/`（remotion-dev/skills、コミット固定）にある。参照してよいが、remotion-license（購入・決済）、remotion-saas（AWSキー作成）、remotion-elements（第三者コード取り込み）、remotion-docs（検索クエリ外部送信）は外部アクションを含むため、ユーザーの明示承認なしに実行しない。

- APIキーやトークンをソースに直書きしない。地図等でキーが必要な場合は環境変数経由にし、コミット前に混入チェックをする。

- 代替の動画基盤として HyperFrames（`~/workspace/animation-tools/hyperframes/`、Apache-2.0）がある。HTML/CSS/JSの画面をそのままMP4化でき、既存LP資産と地続き。実行時は必ず `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1` を付けてテレメトリを止める。HeyGenの有料サービス（Studio・クラウドレンダ・音声）には寄せない。

- スキル系の演出リポジトリ原本は `~/workspace/animation-tools/skills-src/` にコミット固定で置いてある（huashu-motion、cinetic、anidoodle、huashu-art-motion）。使う場合は内容を確認し、未知のスクリプトを無検証で実行しない。huashu-motionの `npx --yes` フォールバック経路は踏まない。
