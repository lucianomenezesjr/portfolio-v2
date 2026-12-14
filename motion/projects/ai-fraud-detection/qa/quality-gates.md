# Quality gates

Planned gates for the rendered pilot:

- G0: MP4 exists, decodes and matches 30s / 30fps / 1920×1080.
- G1: real UI remains readable at full frame and in representative stills.
- G2: no empty motion run longer than the film's designed opening breath.
- G3: closing hold stays at or below 1.4s.
- G4: one visual hero per frame; camera movement establishes hierarchy.
- G5: no HUD counters, progress bars, fake metrics, generic dashboard or page chrome.

The final report will quote measured `ffprobe`, Remotion and frame-inspection results rather than self-certifying from source code.
