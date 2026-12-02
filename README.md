# Advent of Code – TypeScript

Solutions for [Advent of Code](https://adventofcode.com/) puzzles, written in TypeScript and run on Node.js.

> **AI usage note:** AI was used only as a search engine, as a quick inline refactoring tool and to maintain this `README.md` file.


## Prerequisites

- **Node.js 22.14.0** (pinned in `.nvmrc`)
- npm

If you use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install
nvm use
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the runner config file in your home directory, using the template as a starting point:

   ```bash
   cp .aoc_config.json.TEMPLATE ~/.aoc_config.json
   ```

   Then edit `~/.aoc_config.json` to select a puzzle:

   ```json
   {
     "year": "y2026",
     "day": "d01",
     "part": "part1",
     "mode": "sample"
   }
   ```

   | Field  | Format                     | Description                                  |
   | ------ | -------------------------- | -------------------------------------------- |
   | `year` | `y2020`, `y2021`, ...      | Puzzle year                                  |
   | `day`  | `d01`, `d02`, ...          | Puzzle day (zero-padded)                     |
   | `part` | `part1` or `part2`         | Puzzle part                                  |
   | `mode` | `sample` or `input`        | Run against sample data or your real input   |

3. Add your puzzle input. Inputs are personal to each Advent of Code account and are git-ignored, so place them manually:

   ```
   data/<year>/<day>/input.data     # your puzzle input (git-ignored)
   data/<year>/<day>/sample.data    # example input from the puzzle description
   ```

## Usage

Build and run the puzzle selected in `~/.aoc_config.json`:

```bash
npm run dev
```

### Overriding the config from the command line

Pass any combination of year, day, part and mode as arguments, in any order. Arguments override the config **and are saved back to `~/.aoc_config.json`**, so later runs reuse them:

```bash
npm run dev                         # set nothing
npm run dev y2026                   # set only the year
npm run dev d01                     # set only the day
npm run dev part1                   # set only the part
npm run dev sample                  # set only the data mode
npm run dev y2026 d01               # set only the year and day
npm run dev y2026 part1             # set only the year and part
npm run dev y2026 sample            # set only the year and data mode
npm run dev d01 part1               # set only the day and part
npm run dev d01 sample              # set only the day and data mode
npm run dev part1 sample            # set only the part and data mode
npm run dev y2026 d01 part1         # set only the year, day and part
npm run dev y2026 d01 input         # set only the year, day and data mode
npm run dev d01 part1 input         # set only the day, part and input
npm run dev y2026 d01 part1 input   # set everything
```

### Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run build` | Compile TypeScript from `src/` into `dist/`  |
| `npm start`     | Run the compiled code in `dist/`             |
| `npm run dev`   | Compile, then run                            |

## Project structure

```
.
├── data/
│   └── y2026/d01/
│       ├── sample.data
│       └── input.data          # git-ignored
├── src/
│   ├── index.ts                # entry point: reads config + CLI args, runs a solution
│   ├── config.ts               # reads/writes ~/.aoc_config.json
│   ├── aggregator.ts           # maps "year/day/part" keys to solution functions
│   └── y2026/d01/
│       ├── part1.ts
│       └── part2.ts
├── .aoc_config.json.TEMPLATE
├── package.json
└── tsconfig.json
```

## Adding a new solution

1. Create the solution files, e.g. `src/y2026/d02/part1.ts`:

   ```ts
   export function part1(mode: string): number {
     // mode is "sample" or "input"
     return 0;
   }
   ```

2. Add the data files under `data/y2026/d02/` (`sample.data`, `input.data`).

3. Register the solution in `src/aggregator.ts`:

   ```ts
   import { part1 as part1_2026_d02 } from "./y2026/d02/part1.js";

   export const SOLUTION_MAPPING: Record<string, SolutionFunction> = {
     // ...
     "y2026/d02/part1": part1_2026_d02,
   };
   ```

   Note the `.js` extension in imports — the project uses native ES modules.

4. Run it:

   ```bash
   npm run dev -- y2026 d02 part1 sample
   ```
