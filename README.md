# Twitch Trigger Overlay Animations

A collection of transparent, standalone HTML animations for [OBS Studio](https://obsproject.com/), designed to be triggered by Twitch chat. Each animation can be added as a Browser source and triggered locally for preview or from Twitch chat with a command.

No build step is required for the animations themselves. Each source lives in its own folder, keeps its editable settings in a `CONFIG` object, and includes a matching configuration reference.

[Open the live animation demo](https://meliacode.github.io/twitch-trigger-overlay-animations/).

## Animations

| Animation               | Twitch command        | Source                                                                                                                 |
| ----------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Autumn Leaves           | `!autumn-leaves`      | [`src/autumn-leaves/autumn-leaves.html`](src/autumn-leaves/autumn-leaves.html)                                         |
| Confetti Explosion      | `!confetti-explosion` | [`src/confetti-explosion/confetti-explosion.html`](src/confetti-explosion/confetti-explosion.html)                     |
| Confetti Rain           | `!confetti-rain`      | [`src/confetti-rain/confetti-rain.html`](src/confetti-rain/confetti-rain.html)                                         |
| Cyber Glitch Screen     | `!cyber-glitch`       | [`src/cyber-glitch-screen/cyber-glitch-screen.html`](src/cyber-glitch-screen/cyber-glitch-screen.html)                 |
| Cyberpunk Pew Pew       | `!pewpew`             | [`src/cyberpunk-pew-pew/cyberpunk-pew-pew.html`](src/cyberpunk-pew-pew/cyberpunk-pew-pew.html)                         |
| Fireworks               | `!fireworks`          | [`src/fireworks/fireworks.html`](src/fireworks/fireworks.html)                                                         |
| Gifts Rain              | `!gifts`              | [`src/gifts-rain/gifts-rain.html`](src/gifts-rain/gifts-rain.html)                                                     |
| Hellfire Candles        | `!hellfire`           | [`src/hellfire-candles/hellfire-candles.html`](src/hellfire-candles/hellfire-candles.html)                             |
| Horror Screen Tear      | `!scream`             | [`src/horror-screen-tear/horror-screen-tear.html`](src/horror-screen-tear/horror-screen-tear.html)                     |
| Meteor Shower           | `!meteor-shower`      | [`src/meteor-shower/meteor-shower.html`](src/meteor-shower/meteor-shower.html)                                         |
| Party Lights Laser      | `!party-laser`        | [`src/party-lights-laser/party-lights-laser.html`](src/party-lights-laser/party-lights-laser.html)                     |
| Party Lights Spotlights | `!party-spotlights`   | [`src/party-lights-spotlights/party-lights-spotlights.html`](src/party-lights-spotlights/party-lights-spotlights.html) |
| Sakura Petal Storm      | `!sakura-storm`       | [`src/sakura-petal-storm/sakura-petal-storm.html`](src/sakura-petal-storm/sakura-petal-storm.html)                     |
| Snowfall                | `!snowfall`           | [`src/snowfall/snowfall.html`](src/snowfall/snowfall.html)                                                             |
| Spread Love Rainbow     | `!spreadlove`         | [`src/spread-love-rainbow/spread-love-rainbow.html`](src/spread-love-rainbow/spread-love-rainbow.html)                 |
| Starry Sky              | `!starry-sky`         | [`src/starry-sky/starry-sky.html`](src/starry-sky/starry-sky.html)                                                     |
| Swarm of Butterflies    | `!butterflies`        | [`src/swarm-of-butterflies/swarm-of-butterflies.html`](src/swarm-of-butterflies/swarm-of-butterflies.html)             |
| Torrential Rain         | `!torrential-rain`    | [`src/torrential-rain/torrential-rain.html`](src/torrential-rain/torrential-rain.html)                                 |

## Get started

Choose how to use the animations in OBS:

- **One animation per Browser source:** add an individual HTML file from `src/<animation-id>/` and configure its own `TWITCH` object.
- **A shared concurrency limit:** add [`src/animation-queue.html`](src/animation-queue.html) as one Browser source. Configure its `TWITCH` object and `ANIMATIONS` table; it loads the animation files from `src/` and plays up to three at once. Keep the entire `src/` folder together. Avoid adding the same animations separately to the scene, or they can play twice.

See the [queue setup in GUIDE.md](GUIDE.md#queue-several-animations-in-one-obs-source) for the full walkthrough. The queue is an OBS source; `dist/` contains the local preview only.

### Individual animation setup

1. Download or clone this repository to your computer and extract it if downloaded as a ZIP.
2. Choose an animation above, then add its HTML file to OBS as a local Browser source. Set the source dimensions to your canvas size.
3. To enable a chat command, edit the file’s `TWITCH` object, and enter your Twitch channel name.
4. Adjust the `CONFIG` object if desired; the `CONFIG.md` beside the HTML file describes its settings and default command. Refresh the OBS source after saving changes.

Read [GUIDE.md](GUIDE.md) for the OBS setup walkthrough. Read [INSTRUCTION.md](INSTRUCTION.md) to create an animation and add it to the demo.

## Preview locally

Open [`dist/index.html`](dist/index.html) in a browser and select an animation from the picker. **Play animation** adds it to the preview without Twitch. Play multiple animations to preview up to three together; **Clear preview** removes them. Preview layers are removed after 15 seconds and do not reproduce the OBS queue timing. The same source can be previewed once by adding `?preview=1` to its URL.

For a local web server, install the development dependency and run:

```bash
npm install
npm start
```

Then open [http://localhost:3000/](http://localhost:3000/). The server serves the demo from `dist/` and exposes `src/` for animation previews. The animation files use CDN scripts, so the preview and OBS Browser source need internet access for those libraries and for Twitch chat support.

## Repository layout

```text
src/
  animation-queue.html   Optional shared OBS Browser source
  <animation-id>/
    <animation-id>.html  Standalone OBS Browser source
    CONFIG.md            Settings reference for that animation
dist/
  index.html             Local animation picker and preview
  demo.css               Demo styles
GUIDE.md                 Install an animation in OBS
INSTRUCTION.md           Add an animation to the repository
```

## Contributing

Keep animations standalone, transparent, and safe to trigger repeatedly. Before submitting a new one, follow [INSTRUCTION.md](INSTRUCTION.md), update the demo, and run:

```bash
npm run check
```

## License

Released under the [MIT License](LICENSE).
