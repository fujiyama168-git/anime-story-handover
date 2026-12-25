# animation-tools

2026-12-25 導入。詳細は ~/workspace/your_files/animation-tools-report-2026-12-25.md

- `remotion-sample/` Remotion 4.0.551 試作プロジェクト（レンダリング確認済み）
  - `npm run render` で out/title-animation.mp4 を再生成
- `hyperframes/` HyperFrames CLI 0.10.70（Apache-2.0）
  - **必ずテレメトリ無効で実行**: `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 npx hyperframes ...`
- `web-libs/` LP・業務システム用ライブラリ（バージョン固定）
  - gsap 3.15.1 / animejs 5.1.0 / motion 15.0.3 / three 0.188.0
  - @react-three/fiber 9.8.2 / lottie-web 5.13.0 / @rive-app/canvas 2.61.0
  - @motion-canvas/core・2d 3.17.2 / react・react-dom 19.3.1
- `manim/` Manim 0.22.1（venv隔離、.venv/bin/manim）
