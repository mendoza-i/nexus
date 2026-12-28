# Nexus

A browser-only agent collection. Open index.html locally or publish this directory as a static site. No dependencies or API keys are required.

| Agent | Personality | What its demo shows |
|---|---|---|
| [Aisha](agents/aisha) | Calm and patient | Drafts a reply and waits for approval |
| [Hawk](agents/hawk) | Sharp, always on watch | Finds a website that is down |
| [Mercury](agents/mercury) | Quick and playful | Sorts messages and writes a reply |
| [Heim](agents/heim) | Slow, warm and honest | Finds a file and never guesses |

The harness demos are simulations. No agent is connected to a real website, inbox or folder yet.

## How it is organized

- agents has one folder for each agent: its harness, view, mascot and README.
- shared has everything the agents have in common: the starfield, layout, fonts and the viewer that builds the cards, profiles and maps.
- index.html loads the shared files and the agents, in the order of their cards.

## Add an agent

1. Copy the folder of an agent, such as agents/hawk, and rename it.
2. Change harness.js, view.js and view.css. Give it its own moods, words, voice and entrance.
3. Load its files in index.html, next to the other agents. Its card appears by itself.

The home page is made for four cards in a row. For more, change `repeat(4` in shared/base.css.

## Publish on GitHub Pages

Upload everything in this folder to your repository. Then open Settings, Pages, choose the main branch and the root folder, and save.
