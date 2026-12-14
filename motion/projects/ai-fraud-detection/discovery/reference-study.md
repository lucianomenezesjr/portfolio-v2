# Reference study — video-shotcraft V2

Reference gallery: https://vincentwei1021.github.io/video-shotcraft/

Primary recipe: `scanline-assemble-flyin`.

Local source inspected:

`/home/lucianojr/.codex/skills/video-shotcraft/demos/effects/scanline-assemble-flyin/ScanlineAssembleFlyin.tsx`

The implementation was studied for the following production decisions and reimplemented in the V2 composition:

- blueprint slots visible before assembly;
- constant-speed scanline across the board;
- landing time derived from the slot lower edge;
- pre-launch before the line arrives;
- different off-canvas origins per component;
- overshoot landing and directional blur while moving;
- short corner “snap” confirmation after landing;
- final assembled state with a readable hold.

The V2 uses an independent implementation because the original demo is branded for the shot library and imports its private fixture tree. The motion grammar is retained, while the visual system and components are rebuilt for CASE Antifraude. Complementary logic is adapted from `dataviz-landscape-open`, `bezier-source-converge-merge`, `crane-rise-reveal`, `scanline-annotate-focus`, `line-carry-transition` and `ui-strip-away-outro`.
