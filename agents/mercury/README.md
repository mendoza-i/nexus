# Mercury, the messenger

Quick, playful and never one fixed shape. It splashes into the page, its words drip into place, and its voice is the fastest of the four.

![All nine moods](mascot/all-moods.gif)

## Moods

These belong to Mercury only.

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

## Harness demo

The map is a path that splits in two and joins again. Two messages arrive. One is spam and one is a real client. Mercury writes a reply, then holds it until you say OK. It is a local simulation: nothing leaves the browser.

## Files

- `harness.js` has the rooms on the map, the lines between them and the steps of the demo. The step with `ask` waits for your click.
- `view.js` has its name, color, words, voice, entrance and the background behind it.
- `view.css` has the movement of its words, its background and its buttons.
- `mascot/mercury.js` is the character. It works alone on any website: `<mercury-bot mood="still"></mercury-bot>`.
- `mascot/mercury.svg` is the small picture on the buttons and the map.
- `mascot/demo.html` is a page to try every mood and the voice.
- `mascot/gifs`, `stills`, `moods`, `icons` and `layers` hold the pictures for using it outside this website.
