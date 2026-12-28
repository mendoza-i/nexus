# Mercury

A mascot for your AI agent: a silver water drop with calm dark eyes. Mercury is liquid and carries messages. Every mood is something only a drop can do: it splits, stretches, boils and melts.

![All nine moods](all-moods.gif)

**Start here:** open `demo.html` in your browser. Press the moods, then press **Give Mercury a job**.

## The nine moods

These belong to Mercury only. No other agent has them.

| Mood | What Mercury does | When to use it |
|---|---|---|
| `still` | Its eyes melt together and split again when it blinks | No new messages |
| `typing` | Its face becomes three typing dots | Writing a reply for you |
| `splitting` | Splits into two small drops with one eye each, then joins again | Two chats at once |
| `rushing` | Flies sideways like a comet, with small drops behind it | Sending it now |
| `rippling` | Ripples spread on the floor around it | Talking to you |
| `holding` | Balances a small drop on its tip and looks up at it | Waiting for your OK to send |
| `delivered` | The small drop flies off, then its eyes become two check marks | Sent and read |
| `boiling` | Turns hot, shakes and bubbles over | Too much at once. Help |
| `melted` | Melts into a puddle and breathes a bubble in and out | Off for the night |

## What's in the folder

| Folder or file | Use it for |
|---|---|
| `all-moods.gif` | Showing every mood in one picture |
| `demo.html` | Trying every mood and the voice |
| `mercury.js` | Putting Mercury on a website. This one file is all a site needs |
| `moods/` | Animated pictures with a clear background (SVG), for pages where you can't add a script |
| `gifs/` | Animated pictures for places that don't play SVG, such as chat apps. The background is cream `#ece9e2` |
| `stills/` | Pictures that don't move, with a clear background (PNG) |
| `icons/` | Browser tab icon, phone icons and a square profile picture |
| `layers/` | body, body hot, body puddle, body small drop, body comet, bead, bead hot, shadow: separate pictures for making new moods |

## Put Mercury on a website

1. Copy `mercury.js` into your site's folder.
2. Add these two lines where you want it to appear:

```html
<script src="mercury.js"></script>
<mercury-bot mood="still" style="width: 240px"></mercury-bot>
```

Change `240px` to make it bigger or smaller.

## Change the mood

```js
const mercury = document.querySelector('mercury-bot');
mercury.mood = 'typing';
```

## Make Mercury speak

```js
await mercury.speak('You have one new message.');
await mercury.speak('Your reply is ready. Can I send it?', { then: 'holding' });
```

- Mercury sounds clear and fast. It uses the browser's own voice, so it is a little different on each device. Change it with `{ pitch: 1, rate: 1 }`.
- `then` is the mood it goes to when it finishes.
- Browsers only allow sound after the visitor has clicked something on the page.
- `mercury.quiet()` stops it.

If you have a voice recording, Mercury can follow it:

```html
<audio id="voice" src="voice.mp3" controls></audio>
```

```js
document.querySelector('#voice').addEventListener('play', (event) => mercury.follow(event.target), { once: true });
```

## Connect Mercury to your agent

This sends a message to your agent, shows Mercury at work while the agent thinks, then reads the answer out loud. It fits an n8n workflow that starts with a Webhook node and ends with a Respond to Webhook node.

```js
async function askAgent(message) {
  mercury.mood = 'typing';
  try {
    const answer = await fetch('https://YOUR-N8N-ADDRESS/webhook/YOUR-PATH', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!answer.ok) throw new Error('The agent answered with ' + answer.status);
    const { text } = await answer.json();
    await mercury.speak(text, { then: 'holding' });
  } catch (error) {
    console.error(error);
    await mercury.speak('Something went wrong. Please try again.', { then: 'boiling' });
  }
}
```

- Replace the address with your own webhook address.
- The workflow must answer with JSON that has a `text` field, like `{ "text": "You have one new message." }`.
- When the person says OK, set `mercury.mood = 'rushing'`, then `mercury.mood = 'delivered'`.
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
| Silver | `#8d95a1` | The body |
| Steel | `#6a727e` | Ripples, small details |
| Copper | `#ad7a70` | The body in `boiling` |
| Night | `#1c2230` | Text, buttons, icon background |
| Cream | `#ece9e2` | Background |

## If you make a new mood for Mercury

- Keep it a drop and two eyes.
- It moves like liquid: squash, stretch, split and join. Nothing snaps.
- It turns copper only in `boiling`. That is why people notice it.
- Visitors who turn off animations on their device see a still picture. That is on purpose.
