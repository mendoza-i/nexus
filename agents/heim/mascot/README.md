# Heim

A mascot for your AI agent: a garnet red hexagon with gold hexagon eyes. Heim means home. Every mood comes from a house or a safe: it glows like a window, knocks, unlocks, guards and turns its lights out.

![All nine moods](all-moods.gif)

**Start here:** open `demo.html` in your browser. Press the moods, then press **Give Heim a job**.

## The nine moods

These belong to Heim only. No other agent has them.

| Mood | What Heim does | When to use it |
|---|---|---|
| `home` | Its eyes glow like windows with a fire inside | Everything is in its place |
| `collecting` | Pulls small gold tiles into itself, one after another | Saving new files |
| `unlocking` | Turns like the dial of a safe until it clicks open | Looking for what you asked |
| `talking` | Small rooms light up below it | Talking to you |
| `knocking` | Knocks twice, then looks at you | It needs your answer |
| `found` | Holds up a gold tile. Its eyes become little houses | It found your file |
| `unsure` | Wobbles on one corner, one eye up and one eye flat | It says so. It never guesses |
| `guarding` | Stands behind a gold shield with stern eyes | Keeping private things private |
| `lightsout` | Goes dark with the blinds down and one night light on | Closed for the night |

## What's in the folder

| Folder or file | Use it for |
|---|---|
| `all-moods.gif` | Showing every mood in one picture |
| `demo.html` | Trying every mood and the voice |
| `heim.js` | Putting Heim on a website. This one file is all a site needs |
| `moods/` | Animated pictures with a clear background (SVG), for pages where you can't add a script |
| `gifs/` | Animated pictures for places that don't play SVG, such as chat apps. The background is cream `#ece9e2` |
| `stills/` | Pictures that don't move, with a clear background (PNG) |
| `icons/` | Browser tab icon, phone icons and a square profile picture |
| `layers/` | body, body lights off, body on corner, gold tile, shadow: separate pictures for making new moods |

## Put Heim on a website

1. Copy `heim.js` into your site's folder.
2. Add these two lines where you want it to appear:

```html
<script src="heim.js"></script>
<heim-bot mood="home" style="width: 240px"></heim-bot>
```

Change `240px` to make it bigger or smaller.

## Change the mood

```js
const heim = document.querySelector('heim-bot');
heim.mood = 'collecting';
```

## Make Heim speak

```js
await heim.speak('Your projects are all here.');
await heim.speak('I found a locked file. Can I open it?', { then: 'knocking' });
```

- Heim sounds low and slow. It uses the browser's own voice, so it is a little different on each device. Change it with `{ pitch: 1, rate: 1 }`.
- `then` is the mood it goes to when it finishes.
- Browsers only allow sound after the visitor has clicked something on the page.
- `heim.quiet()` stops it.

If you have a voice recording, Heim can follow it:

```html
<audio id="voice" src="voice.mp3" controls></audio>
```

```js
document.querySelector('#voice').addEventListener('play', (event) => heim.follow(event.target), { once: true });
```

## Connect Heim to your agent

This sends a message to your agent, shows Heim at work while the agent thinks, then reads the answer out loud. It fits an n8n workflow that starts with a Webhook node and ends with a Respond to Webhook node.

```js
async function askAgent(message) {
  heim.mood = 'collecting';
  try {
    const answer = await fetch('https://YOUR-N8N-ADDRESS/webhook/YOUR-PATH', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!answer.ok) throw new Error('The agent answered with ' + answer.status);
    const { text } = await answer.json();
    await heim.speak(text, { then: 'knocking' });
  } catch (error) {
    console.error(error);
    await heim.speak('Something went wrong. Please try again.', { then: 'unsure' });
  }
}
```

- Replace the address with your own webhook address.
- The workflow must answer with JSON that has a `text` field, like `{ "text": "Your projects are all here." }`.
- When the person says OK, set `heim.mood = 'unlocking'`, then `heim.mood = 'found'`.
- Anyone who visits the page can see the webhook address, so never put a password or an API key in this code.

## Add the icons

Copy the `icons` folder into your site, then put this inside `<head>`:

```html
<link rel="icon" href="icons/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
```

Use `icons/profile-picture.png` for a profile photo. It still fits when the app cuts it into a circle.

## Colors

| Color | Code | Where |
|---|---|---|
| Garnet | `#8c1025` | The body, text on light pages |
| Dark garnet | `#3d0510` | The body in `lightsout` |
| Gold | `#e3a71c` | Eyes, tiles, shield |
| Champagne | `#f1d9a2` | Icon background |
| Cream | `#ece9e2` | Background |

## If you make a new mood for Heim

- Keep it a hexagon and two eyes.
- It is heavy: it thumps, turns and clicks. It never floats.
- It stands on a corner only in `unsure`. That is why people notice it.
- Visitors who turn off animations on their device see a still picture. That is on purpose.
