# Fireworks

Colorful particle explosions burst above the stream.

To preview this animation once without Twitch, add `?preview=1` to its URL or use the local demo in `dist/`.

## Twitch configuration

When using the [shared OBS queue](../../GUIDE.md#queue-several-animations-in-one-obs-source), configure the channel and command in `src/animation-queue.html`; the animation settings below still apply.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!fireworks",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

`globalCooldown` waits 0.5 seconds between animations. `userCooldown` prevents the same person from using this command more than once every 5 seconds. Both values are in milliseconds.

## Animation configuration

| Setting             | Default value | Description                                       |
| ------------------- | ------------- | ------------------------------------------------- |
| `rocketCount`       | `12`          | Number of rockets launched per trigger.           |
| `launchDelay`       | `150`         | Time between new rocket launches in milliseconds. |
| `particlesPerBurst` | `60`          | Number of particles created by each explosion.    |

## LOCAL_CONFIG

No internal tuning values are currently exposed for this animation.
