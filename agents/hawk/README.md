# Hawk, the hunter

Sharp, fast and always on watch. It dives into the page, its words slash in from the side, and its voice is high and quick.

![All nine moods](mascot/all-moods.gif)

## Moods

These belong to Hawk only.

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

## Harness demo

The map is a triangle. Every hour it checks the websites. In the demo, one is down. Hawk asks before it looks for the cause, and it never changes a website by itself. It is a local simulation: nothing leaves the browser.

## Files

- `harness.js` has the rooms on the map, the lines between them and the steps of the demo. The step with `ask` waits for your click.
- `view.js` has its name, color, words, voice, entrance and the background behind it.
- `view.css` has the movement of its words, its background and its buttons.
- `mascot/hawk.js` is the character. It works alone on any website: `<hawk-bot mood="perched"></hawk-bot>`.
- `mascot/hawk.svg` is the small picture on the buttons and the map.
- `mascot/demo.html` is a page to try every mood and the voice.
- `mascot/gifs`, `stills`, `moods`, `icons` and `layers` hold the pictures for using it outside this website.
