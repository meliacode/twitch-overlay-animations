# Spread Love Rainbow

A rainbow-colored heart burst spreads from a random position within the center of the screen. Each trigger adds another burst to the existing animation.

To preview this animation once without Twitch, add `?preview=1` to its URL or use the local demo in `dist/`.

## Twitch configuration

When using the [shared OBS queue](../../GUIDE.md#queue-several-animations-in-one-obs-source), configure the channel and command in `src/animation-queue.html`; the animation settings below still apply.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!spreadlove",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

`globalCooldown` waits 0.5 seconds between animations. `userCooldown` prevents the same person from using this command more than once every 5 seconds. Both values are in milliseconds.

## Animation configuration

| Setting           | Default value                                                          | Description                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `count`           | `200`                                                                  | Number of hearts created per trigger.                                                                                                             |
| `duration`        | `5000`                                                                 | Maximum animation duration in milliseconds.                                                                                                       |
| `minSize`         | `10`                                                                   | Smallest heart size in pixels.                                                                                                                    |
| `maxSize`         | `40`                                                                   | Largest heart size in pixels.                                                                                                                     |
| `speedMultiplier` | `3`                                                                    | Movement-speed multiplier. Use values above `1` for faster hearts and below `1` for slower hearts.                                                |
| `originSpread`    | `0.3`                                                                  | Width and height of the randomized center zone, expressed as a fraction of the canvas. `0.3` limits burst origins to the middle 30% of each axis. |
| `colors`          | `white, red, pink, purple, blueDark, blueLight, green, yellow, orange` | Heart palette. Choose one or more of: `white`, `red`, `pink`, `purple`, `blueDark`, `blueLight`, `green`, `yellow`, `orange`.                     |

## LOCAL_CONFIG

No internal tuning values are currently exposed for this animation.
