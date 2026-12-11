# Swarm of Butterflies

A colorful swarm of butterflies flies across the screen. All butterflies share one rendering loop to reduce per-frame scheduling overhead.

To preview this animation once without Twitch, add `?preview=1` to its URL or use the local demo in `dist/`.

## Twitch configuration

When using the [shared OBS queue](../../GUIDE.md#queue-several-animations-in-one-obs-source), configure the channel and command in `src/animation-queue.html`; the animation settings below still apply.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!butterflies",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

`globalCooldown` waits 0.5 seconds between animations. `userCooldown` prevents the same person from using this command more than once every 5 seconds. Both values are in milliseconds.

## Animation configuration

| Setting    | Default value                                                          | Description                                                                                                                              |
| ---------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `count`    | `100`                                                                  | Number of butterflies released per trigger.                                                                                              |
| `maxDelay` | `5`                                                                    | Maximum stagger delay before a butterfly begins to fly, in seconds.                                                                      |
| `colors`   | `white, red, pink, purple, blueDark, blueLight, green, yellow, orange` | Named wing-color palette. Choose one or more of: `white`, `red`, `pink`, `purple`, `blueDark`, `blueLight`, `green`, `yellow`, `orange`. |

## LOCAL_CONFIG

No internal tuning values are currently exposed for this animation.
