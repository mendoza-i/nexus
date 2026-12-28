# Hawk

A mascot for your AI agent: a sapphire upside-down triangle with sharp gold eyes. Hawk is a hunter. Every mood comes from how a hawk behaves: it perches, hunts, dives and sleeps with one eye open.

![All nine moods](all-moods.gif)

**Start here:** open `demo.html` in your browser. Press the moods, then press **Give Hawk a job**.

## The nine moods

These belong to Hawk only. No other agent has them.

| Mood | What Hawk does | When to use it |
|---|---|---|
| `perched` | Balances on its point and looks around in quick snaps | Watching. Nothing is wrong |
| `hunting` | Searches the floor with a beam of light | Searching. Checking your websites |
| `locked` | Stares at one thing while three gold marks close around it | It found something |
| `diving` | Folds up and dives at the floor | Going in for a closer look |
| `calling` | Sound waves shaped like its own point move below it | Talking to you |
| `curious` | Tilts its head far to each side, with one eye bigger | Waiting for your answer |
| `alarm` | Flips into a warning sign. Its eyes become an exclamation mark | A website is down. Look now |
| `caught` | Spins on its point like a top, then winks | Found the cause. Job done |
| `oneeye` | Sits in the dark. One eye sleeps, the other watches, then they swap | Resting, but still on watch |

## What's in the folder

| Folder or file | Use it for |
|---|---|
| `all-moods.gif` | Showing every mood in one picture |
| `demo.html` | Trying every mood and the voice |
| `hawk.js` | Putting Hawk on a website. This one file is all a site needs |
| `moods/` | Animated pictures with a clear background (SVG), for pages where you can't add a script |
| `gifs/` | Animated pictures for places that don't play SVG, such as chat apps. The background is cream `#ece9e2` |
| `stills/` | Pictures that don't move, with a clear background (PNG) |
| `icons/` | Browser tab icon, phone icons and a square profile picture |
| `layers/` | body, body night, body warning sign, shadow: separate pictures for making new moods |

## Put Hawk on a website

1. Copy `hawk.js` into your site's folder.
2. Add these two lines where you want it to appear:

```html
<script src="hawk.js"></script>
<hawk-bot mood="perched" style="width: 240px"></hawk-bot>
```

Change `240px` to make it bigger or smaller.

## Change the mood

```js
const hawk = document.querySelector('hawk-bot');
hawk.mood = 'hunting';
```

## Make Hawk speak

```js
await hawk.speak('One of your pages is down.');
await hawk.speak('One of your pages is down. Should I take a closer look?', { then: 'curious' });
```

- Hawk sounds high and quick. It uses the browser's own voice, so it is a little different on each device. Change it with `{ pitch: 1, rate: 1 }`.
- `then` is the mood it goes to when it finishes.
- Browsers only allow sound after the visitor has clicked something on the page.
- `hawk.quiet()` stops it.

If you have a voice recording, Hawk can follow it:

```html
<audio id="voice" src="voice.mp3" controls></audio>
```

```js
document.querySelector('#voice').addEventListener('play', (event) => hawk.follow(event.target), { once: true });
```

## Connect Hawk to your agent

This sends a message to your agent, shows Hawk at work while the agent thinks, then reads the answer out loud. It fits an n8n workflow that starts with a Webhook node and ends with a Respond to Webhook node.

```js
async function askAgent(message) {
  hawk.mood = 'hunting';
  try {
    const answer = await fetch('https://YOUR-N8N-ADDRESS/webhook/YOUR-PATH', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!answer.ok) throw new Error('The agent answered with ' + answer.status);
    const { text } = await answer.json();
    await hawk.speak(text, { then: 'curious' });
  } catch (error) {
    console.error(error);
    await hawk.speak('Something went wrong. Please try again.', { then: 'alarm' });
  }
}
```

- Replace the address with your own webhook address.
- The workflow must answer with JSON that has a `text` field, like `{ "text": "One of your pages is down." }`.
- When the person says OK, set `hawk.mood = 'diving'`, then `hawk.mood = 'caught'`.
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
| Sapphire | `#1c3486` | The body, text on light pages |
| Night sapphire | `#0d1c4c` | The body in `oneeye` |
| Gold | `#e3a71c` | Eyes, buttons, icon background |
| Cream | `#ece9e2` | Background |

## If you make a new mood for Hawk

- Keep it a triangle and two eyes. No beak, no wings.
- It moves like a bird: hold still, then snap. No slow swaying.
- The point faces up only in `alarm`. That is why people notice it.
- Visitors who turn off animations on their device see a still picture. That is on purpose.
