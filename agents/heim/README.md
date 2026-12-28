# Heim, the keeper

Slow, heavy, warm and honest. It rolls into the page, its words switch on like lights in a house, and its voice is deep and slow.

![All nine moods](mascot/all-moods.gif)

## Moods

These belong to Heim only.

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

## Harness demo

The map is a hexagon with six rooms. You ask for a logo. Two files look right, so Heim knocks and asks instead of guessing. Then it saves your choice. It is a local simulation: nothing leaves the browser.

## Files

- `harness.js` has the rooms on the map, the lines between them and the steps of the demo. The step with `ask` waits for your click.
- `view.js` has its name, color, words, voice, entrance and the background behind it.
- `view.css` has the movement of its words, its background and its buttons.
- `mascot/heim.js` is the character. It works alone on any website: `<heim-bot mood="home"></heim-bot>`.
- `mascot/heim.svg` is the small picture on the buttons and the map.
- `mascot/demo.html` is a page to try every mood and the voice.
- `mascot/gifs`, `stills`, `moods`, `icons` and `layers` hold the pictures for using it outside this website.
