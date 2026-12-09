# Chibi assets

Drop the 3D chibi renders here, for example `chibi-01.png`, `chibi-02.png`.

Reference them from a scene with `staticFile()`:

```tsx
import { staticFile } from "remotion";

<SceneFrame
  /* ... */
  chibiSide="left"
  chibiSrc={staticFile("chibi/chibi-01.png")}
/>
```

Guidelines baked into the layout:

- Render with a transparent background.
- Square canvas, subject centered, no cropping at the edges.
- The slot is 480x480, so a 1024x1024 source downsamples cleanly.
- Subject faces the center of the frame: use `chibiSide="right"` when the
  character should look left, and `chibiSide="left"` otherwise.
- The slot sits 350px above the bottom edge to clear the YouTube Shorts UI.
