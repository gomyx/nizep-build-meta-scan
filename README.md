# nizep-build-meta-scan

Small TypeScript command for build meta scan across version strings, written so the output can be committed and diffed.

nizep-build-meta-scan - build meta scan for version strings, in TypeScript


## Documentation

- [Usage guide](./USAGE.md): commands, flags and exit codes
- [Design notes](./DESIGN.md): scope and the decisions behind the output format
- [FAQ](./FAQ.md): common questions about build meta scan
- [Changelog](./CHANGELOG.md): what changed in each release
- [Examples](./EXAMPLES.md): sample inputs and the reports they produce
- [Releases](https://github.com/gomyx/nizep-build-meta-scan/releases) and [wiki](https://github.com/gomyx/nizep-build-meta-scan/wiki)

## Running it

```sh
npx nizep-build-meta-scan sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: caret ranges treat 0.x versions differently from 1.x and above, while numeric pre-release identifiers compare numerically, others lexically.

## Getting it

```sh
npm install github:gomyx/nizep-build-meta-scan
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Leading zeros in numeric fields are invalid.
- Build metadata after + is ignored for precedence.
- A leading v is common in tags but not part of the semver grammar.
- Pre-release versions sort before the release with the same core version.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N versions |
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Malformed versions are flagged, not repaired.

## Questions

**How big can inputs be?**
Inputs are processed version by version, so size is bounded by disk, not memory.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Helping out

Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

Caret ranges treat 0.x versions differently from 1.x and above. Numeric pre-release identifiers compare numerically, others lexically. Leading zeros in numeric fields are invalid. Build metadata after + is ignored for precedence. A leading v is common in tags but not part of the semver grammar. Pre-release versions sort before the release with the same core version.

## Sample output

```
nizep-build-meta-scan [pass] version #1: caret ranges treat 0.x versions differently from 1.x and abo
nizep-build-meta-scan [repair] version #2: numeric pre-release identifiers compare numerically, others 
nizep-build-meta-scan [note] version #3: leading zeros in numeric fields are invalid
nizep-build-meta-scan [pass] version #4: build metadata after + is ignored for precedence
nizep-build-meta-scan [note] version #5: a leading v is common in tags but not part of the semver gra
nizep-build-meta-scan [pass] version #6: pre-release versions sort before the release with the same c
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Flags only, no config file. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
