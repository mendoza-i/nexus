# Aisha

A mascot for your AI agent: a white ball with a gold halo. She floats, looks around, works, speaks and waits for your OK.

**Start here:** open `demo.html` in your browser and press the buttons.

## What's in the folder

| Folder or file | Use it for |
|---|---|
| `demo.html` | Seeing every mood and testing her voice |
| `aisha.js` | Putting her on a website. This one file is all a site needs |
| `moods/` | Animated pictures with a clear background (SVG), for pages where you can't add a script |
| `gifs/` | Animated pictures for places that don't play SVG, such as chat apps and posts. The background is cream `#ece9e2` |
| `stills/` | Pictures that don't move, with a clear background (PNG), for slides, posts and thumbnails |
| `icons/` | Browser tab icon, phone icons and a square profile picture |
| `layers/` | Her body, halo, headphones and shadow as separate pictures, for making new poses |

## Put her on a website

1. Copy `aisha.js` into your site's folder.
2. Add these two lines where you want her to appear:

```html
<script src="aisha.js"></script>
<aisha-bot mood="ready" style="width: 240px"></aisha-bot>
```

Change `240px` to make her bigger or smaller.

## Change her mood

```js
const aisha = document.querySelector('aisha-bot');
aisha.mood = 'working';
```

| Mood | What she does | When to use it |
|---|---|---|
| `ready` | Floats, looks around and blinks | Nothing is happening |
| `working` | Halo off, evil eyes, reads invisible screens | The agent is busy |
| `speaking` | Gold pills move below her | `speak()` turns this on for you |
| `waiting` | Her eyes become a pause button | A person has to approve something |
| `done` | Hops and smiles | The job is finished |
| `vibing` | Gold headphones and music notes | A fun or idle moment |
| `asleep` | Halo down, zzz | The agent is off |

## Make her speak

```js
await aisha.speak('Your draft is ready.');
await aisha.speak('Can I post it?', { then: 'waiting' });
```

- She uses the browser's own voice, so she sounds different on each device.
- `then` is the mood she goes to when she finishes.
- Browsers only allow sound after the visitor has clicked something on the page.
- `aisha.quiet()` stops her.

If you have a voice recording, the pills can follow it:

```html
<audio id="voice" src="voice.mp3" controls></audio>
```

```js
document.querySelector('#voice').addEventListener('play', (event) => aisha.follow(event.target), { once: true });
```

## Connect her to your agent

This sends a message to your agent, shows her working while it thinks, then reads the answer out loud. It fits an n8n workflow that starts with a Webhook node and ends with a Respond to Webhook node.

```js
async function askAgent(message) {
  aisha.mood = 'working';
  try {
    const answer = await fetch('https://YOUR-N8N-ADDRESS/webhook/YOUR-PATH', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (!answer.ok) throw new Error('The agent answered with ' + answer.status);
    const { text } = await answer.json();
    await aisha.speak(text, { then: 'waiting' });
  } catch (error) {
    console.error(error);
    await aisha.speak('Something went wrong. Please try again.', { then: 'ready' });
  }
}
```

- Replace the address with your own webhook address.
- The workflow must answer with JSON that has a `text` field, like `{ "text": "Your draft is ready." }`.
- When the person approves, set `aisha.mood = 'done'`.
- Anyone who visits the page can see the webhook address, so never put a password or an API key in this code.

## Add the icons

Copy the `icons` folder into your site, then put this inside `<head>`:

```html
<link rel="icon" href="icons/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
```

Use `icons/profile-picture.png` for a profile photo. She still fits when the app cuts it into a circle.

## Her colors

| Color | Code | Where |
|---|---|---|
| Gold | `#e3a71c` | Buttons, icon background |
| Deep gold | `#a8730f` | Outlines, small details |
| Brown | `#5e3c00` | Text |
| Cream | `#ece9e2` | Background |
| White | `#ffffff` | Cards |

## Keep her looking like Aisha

- Keep her plain: a ball, a halo and two eyes. Show feelings with the eyes first.
- Her halo comes off only when she works. It becomes headphones when she vibes.
- Leave space around her, so the halo never touches an edge.
- Visitors who turn off animations on their device see her standing still. That is on purpose.
