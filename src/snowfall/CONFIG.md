# Snowfall

Soft snowflakes drift across a transparent stage. A repeated trigger restarts the snowfall instead of adding more particles.

To preview once without Twitch, add `?preview=1` to the URL or use the local demo in `dist/`.

## Twitch configuration

When using the [shared OBS queue](../../GUIDE.md#queue-several-animations-in-one-obs-source), configure the channel and command in `src/animation-queue.html`; the animation settings below still apply.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!snowfall",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

Cooldown values are in milliseconds. Replace the channel placeholder with your Twitch channel name.

## Animation configuration

| Setting      | Default value | Description                             |
| ------------ | ------------- | --------------------------------------- |
| `duration`   | `8000`        | Duration in milliseconds.               |
| `flakeCount` | `200`         | Number of snowflakes.                   |
| `color`      | `#ffffff`     | Snowflake color; accepts any CSS color. |

## LOCAL_CONFIG

| Setting        | Default value            | Description                                        |
| -------------- | ------------------------ | -------------------------------------------------- |
| `minRadius`    | `1.5`                    | Minimum flake radius in pixels.                    |
| `maxRadius`    | `4.5`                    | Maximum flake radius in pixels.                    |
| `minSpeed`     | `55`                     | Minimum falling speed in pixels per second.        |
| `maxSpeed`     | `150`                    | Maximum falling speed in pixels per second.        |
| `drift`        | `24`                     | Horizontal wind speed in pixels per second.        |
| `sway`         | `26`                     | Side-to-side speed variation in pixels per second. |
| `minOpacity`   | `0.45`                   | Minimum flake opacity.                             |
| `outlineColor` | `rgba(65, 95, 120, 0.5)` | Subtle flake outline color for contrast.           |
| `outlineWidth` | `0.7`                    | Outline width in pixels.                           |
| `fadeDuration` | `1000`                   | Fade-out duration in milliseconds.                 |
