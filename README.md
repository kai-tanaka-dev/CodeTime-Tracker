# Aurora Pulse

Aurora Pulse is a solo-focused CodeTime tracker that helps me plan the next micro session, generate a friendly random task, and log the time spent in those slots. The idea is to keep a loose, human-paced journal of what I work on during evenings so that every commit, note, and log entry feels like a natural part of a personal project.

## Goals

- Keep every work session honest and handwritten-looking even when I start with random prompts.
- Capture session stories, not just durations, so the progress log doubles as a micro journal.
- Generate tasks from a list of placeholders across web2/web3, tooling, and research, with enough randomness that it feels like fresh start-of-night inspiration.

## First Steps

1. Build a CLI that can spin up a task prompt and summarize the expected focus.
2. Record session input into a structured JSON file.
3. Provide helpers so I can glance at the last few sessions without running spreadsheets.

## Usage

- `npm run start -- preview --anchor bot` — generate a gently themed work prompt for the night.
- `npm run start -- log --focus "Capture a bot story" --minutes 30 --notes "Went well"` — append a session with context.
- `npm run start -- journal --keep 5` — show the formatted narrative of the last five sessions.
- `npm run start -- pulse` — peek at the energy and domain mix to see where the focus is drifting.
- `npm run start -- export` — refresh `exports/journal.md` with the latest notes in markdown.

## Development & Notes

- The CLI relies on TypeScript + `ts-node`, so `npm run start` keeps the workflow lean at the command line.
- Sessions are persisted into `data/session-history.json` so the journal commands can stay fast even without a database.
- Exported markdown is meant for nightly reviews; I keep the file under an `exports/` folder so it can sit next to manual notes.
