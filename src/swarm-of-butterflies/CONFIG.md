# Swarm of Butterflies

A colorful swarm of butterflies with patterned wings, varied wingbeats, and drifting flight paths rises across the screen. All butterflies share one rendering loop. Repeated triggers add butterflies up to the internal limit; the oldest are removed if necessary.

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

| Setting            | Default value | Description                                          |
| ------------------ | ------------- | ---------------------------------------------------- |
| `minScale`         | `0.45`        | Minimum butterfly scale.                             |
| `maxScale`         | `1.1`         | Maximum butterfly scale.                             |
| `minFlightSeconds` | `5`           | Minimum flight duration in seconds.                  |
| `maxFlightSeconds` | `8`           | Maximum flight duration in seconds.                  |
| `minSway`          | `35`          | Minimum horizontal sway in pixels.                   |
| `maxSway`          | `125`         | Maximum horizontal sway in pixels.                   |
| `minFlapSeconds`   | `0.18`        | Minimum wingbeat half-cycle in seconds.              |
| `maxFlapSeconds`   | `0.34`        | Maximum wingbeat half-cycle in seconds.              |
| `maxButterflies`   | `200`         | Maximum active butterflies across repeated triggers. |
