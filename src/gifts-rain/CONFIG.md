# Gifts Rain

A colorful shower of animated gift boxes falls across the screen.

To preview this animation once without Twitch, add `?preview=1` to its URL or use the local demo in `dist/`.

## Twitch configuration

When using the [shared OBS queue](../../GUIDE.md#queue-several-animations-in-one-obs-source), configure the channel and command in `src/animation-queue.html`; the animation settings below still apply.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!gifts",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

`globalCooldown` waits 0.5 seconds between animations. `userCooldown` prevents the same person from using this command more than once every 5 seconds. Both values are in milliseconds.

## Animation configuration

| Setting           | Default value                                                          | Description                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `count`           | `200`                                                                  | Number of gifts released per trigger.                                                                                            |
| `minSize`         | `15`                                                                   | Smallest gift size in pixels.                                                                                                    |
| `maxSize`         | `40`                                                                   | Largest gift size in pixels.                                                                                                     |
| `speedMultiplier` | `1.2`                                                                  | Falling-speed multiplier. Use values above `1` for faster gifts and below `1` for slower gifts.                                  |
| `colors`          | `white, red, pink, purple, blueDark, blueLight, green, yellow, orange` | Gift-box palette. Choose one or more of: `white`, `red`, `pink`, `purple`, `blueDark`, `blueLight`, `green`, `yellow`, `orange`. |

## LOCAL_CONFIG

No internal tuning values are currently exposed for this animation.
