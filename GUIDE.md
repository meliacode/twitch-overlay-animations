# Install an animation in OBS

This guide adds one animation from this repository as a transparent OBS Browser source and, optionally, enables its Twitch chat trigger.

## 1. Choose and customize an animation

1. Download or clone the repository onto the computer running OBS. If you downloaded a ZIP, extract it first.
2. In `src/`, open the folder for the animation you want; the [README](README.md#animations) lists the available sources and commands.
3. Open the HTML file with the same name as its folder.
4. Edit the `CONFIG` and `TWITCH` object in the script section of the file. The folder's `CONFIG.md` lists the available settings and defaults.

Keep the HTML file together with its folder. The Browser source loads third-party scripts from CDNs, so OBS must be able to access the internet.

## 2. Add the Browser source

1. In OBS, choose **Sources** → **+** → **Browser**.
2. Create a new source and give it a descriptive name, such as `Confetti Explosion`.
3. Enable **Local file** and select the animation's HTML file, for example `src/confetti-explosion/confetti-explosion.html`.
4. Set **Width** and **Height** to the size of the scene or canvas where the overlay will appear, such as `1920` × `1080`.
5. Leave **Custom CSS** empty. The source is already transparent.
6. If the animation should stay connected to Twitch while its scene is hidden, disable **Shutdown source when not visible**.
7. Click **OK**, then position the source in the scene as needed.

The overlay is transparent; only the animation is visible over sources beneath it.

## 3. Test the animation

Use either of these approaches:

- Run `npm start`, open `http://localhost:3000/`, select the animation, and click **Play animation**. You can also open `dist/index.html` directly.
- In OBS, temporarily append `?preview=1` to a URL-based source to trigger it once. For a local-file source, use the demo for this one-time preview, then restore the source to the HTML file.

A URL containing `?preview=1` starts the animation once without connecting to Twitch. The queue uses the same preview mode internally, while a normal source URL connects to Twitch. The demo is a local preview only. Click **Play animation** repeatedly to layer up to three effects; each preview is removed after 15 seconds. Click **Clear preview** to remove them immediately. It does not send Twitch chat commands or reproduce the queue timing. Most effects appear when triggered; Hellfire Candles also runs automatically by default. Its `CONFIG.md` explains how to change that behavior.

## 4. Enable a Twitch command (optional)

Each animation has this object in its HTML file:

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!confetti-explosion",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

Replace `channel` with the channel name without `@`, and keep or change `command`. Twitch connects automatically when the source loads. Cooldowns are in milliseconds: `globalCooldown` spaces animations apart, and `userCooldown` prevents one person from repeatedly using the same command.
Restart or refresh the OBS Browser source after saving.

```js
const TWITCH = {
  channel: "your_twitch_channel",
  command: "!celebrate",
  globalCooldown: 500,
  userCooldown: 5000,
};
```

The command is case-insensitive. It must start with `!` and should be unique among the Browser sources connected to the same channel. These sources use ComfyJS to listen to public chat; do not put a Twitch password, OAuth token, or other secret in the HTML file.

## Queue several animations in one OBS source

To play chat commands with a limited number of effects at once, use `src/animation-queue.html` as a **single** Browser source in OBS. Remove or disable the separate animation sources from the scene to avoid playing them twice. Edit the `TWITCH` object in `src/animation-queue.html`: replace `your_twitch_channel` with your channel name. Refresh the source after saving. Keep the repository folders together, because the queue loads each source from `src/`.

The `ANIMATIONS` table maps each chat command to an animation folder and a playback time in milliseconds. Change a command in this table to customize it for the queue; the individual source's `TWITCH` settings are used only when that source runs independently. Animation `CONFIG` settings still apply. Adjust the playback time if you change an effect's duration or particle settings: the queue unloads the animation at the end of that time, including continuously running effects such as Hellfire Candles, which is temporary when used in the queue.

The queue plays up to three animations simultaneously by default and accepts up to 50 waiting requests. When all slots are occupied, requests wait in arrival order. Change `MAX_CONCURRENT` in `src/animation-queue.html` to `2` if your computer needs a lighter load, or to `1` for strictly sequential playback. Its `globalCooldown` defaults to zero so different commands can be queued together; `userCooldown` limits repeated uses of the same command by one person. Additional requests are ignored while the queue is full. Sources load as slots become available, so an unavailable CDN may delay or prevent an effect from appearing. The queue advances if a source does not finish loading within 15 seconds.

## 5. Use channel-point rewards

Channel-point redemptions are not normal chat commands. Configure a bot or automation you trust to post the animation's command in chat when the reward is redeemed. Keep credentials in that bot or automation tool, never in the animation source.

## Troubleshooting

| Problem                                     | Check                                                                                                                    |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Nothing appears                             | Confirm the Browser source is above the sources it should overlay and its dimensions match the scene.                    |
| The effect is opaque                        | Clear OBS **Custom CSS** and use the supplied HTML file unchanged outside its `CONFIG` and `TWITCH` objects.             |
| A chat command does nothing                 | Confirm the channel is configured without `@`, the command matches exactly, and refresh the Browser source after saving. |
| The animation or Twitch trigger cannot load | Confirm OBS can reach the internet; the sources load ComfyJS and some effect libraries from CDNs.                        |
