# 🧠 Riddle Fiddle Classic

The classic Riddle Fiddle site. For the version with daily challenges and a leaderboard, see [riddle-diddle-preview](https://github.com/User-4945/riddle-diddle-preview).

A small static website for solving riddles. Pick a difficulty, type your answer, and build a streak as you get them right.

## Features

- Random riddles from a local `riddles.json` file, filterable by difficulty
- Answer checking that ignores case, punctuation and a leading "a", "an" or "the"
- A streak counter that unlocks badges at 3, 5 and 10 correct answers
- Optional riddles from the [API Ninjas](https://api-ninjas.com) riddles endpoint
- Light and dark theme, remembered between visits

## Running it locally

The page loads `riddles.json` with `fetch`, which browsers block when you open the HTML file directly. Serve the folder instead:

```bash
# from the project folder
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Adding riddles

Add an object to `riddles.json`:

```json
{
  "question": "What has keys but can't open locks?",
  "answer": "keyboard",
  "difficulty": "easy",
  "category": "logic",
  "source": "Local"
}
```

`difficulty` should be `easy`, `medium` or `hard`.

## API riddles

The "Load API riddle" button calls `/api/riddle`, a Vercel serverless function in `api/riddle.js`. It reads your key from the `API_NINJAS_KEY` environment variable in Vercel, so the key never reaches the browser.

To use it, add `API_NINJAS_KEY` under Vercel's project settings. The function only runs on Vercel, so the button won't work with `http.server` locally.

## Credits

Created by FUN Studios.
