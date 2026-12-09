# Remotion video

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## SairenShortsGitar

YouTube Shorts on the history of the guitar, in Indonesian.

- Composition id: `SairenShortsGitar`
- 1080x1920, 30 fps, 1350 frames (45 s)
- 7 scenes, currently placeholders with replayed entrances

Layout pieces:

- `src/theme.ts` — palette and safe-area measurements
- `src/SairenShortsGitar.tsx` — scene track, timings, and copy
- `src/scenes/SceneFrame.tsx` — kicker, headline, red rule, subtitle bar, chibi slot
- `src/components/SubtitleBar.tsx` — long white bar, black bold text, red accent
- `src/components/Chibi.tsx` — fixed 480 px slot, 350 px above the bottom edge
- `src/components/Background.tsx` — animated dark-red motion backdrop
- `public/chibi/` — drop the 3D character renders here

## Commands

**Install Dependencies**

```console
npm i --loglevel=error
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
