# Party Lights Spotlights

Soft, top-mounted colored gradient beams and a gentle flash create a short party moment on stream.

To preview this animation once without Twitch, add `?preview=1` to its URL or use the local demo in `dist/`.

Repeated triggers replace the current lights and restart their duration.

## Twitch configuration

When using the [shared OBS queue](../../GUIDE.md#queue-several-animations-in-one-obs-source), configure the channel and command in `src/animation-queue.html`; the animation settings below still apply.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!party-spotlights",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

`globalCooldown` waits 0.5 seconds between animations. `userCooldown` prevents the same person from using this command more than once every 5 seconds. Both values are in milliseconds.

## Animation configuration

| Setting    | Default value                                                          | Description                                                                                                                  |
| ---------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `beams`    | `9`                                                                    | Number of top-mounted moving spotlights.                                                                                     |
| `duration` | `7000`                                                                 | Total effect duration in milliseconds.                                                                                       |
| `colors`   | `white, red, pink, purple, blueDark, blueLight, green, yellow, orange` | Beam palette. Choose one or more of: `white`, `red`, `pink`, `purple`, `blueDark`, `blueLight`, `green`, `yellow`, `orange`. |

## LOCAL_CONFIG

No internal tuning values are currently exposed for this animation.
