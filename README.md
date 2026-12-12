# LeadPilot AI

[![CI](https://github.com/AloneRider-pixel/Leadpilot-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/AloneRider-pixel/Leadpilot-AI/actions/workflows/ci.yml)
[![CodeQL](https://github.com/AloneRider-pixel/Leadpilot-AI/actions/workflows/codeql.yml/badge.svg)](https://github.com/AloneRider-pixel/Leadpilot-AI/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

AI-assisted lead intelligence for property and sales workflows. LeadPilot turns lead profiles, conversations, and property context into structured analysis while keeping model credentials on the server.

## Product boundary

The browser is the presentation layer. The Express server is the trust boundary for AI-provider credentials, analysis orchestration, and server-side data access.

```text
React + Vite
     │
     ├── lead workspace
     ├── conversation context
     └── property context
           │
           ▼
      Express API
           │
           ▼
     AnalysisEngine
           │
           ▼
      Google Gemini
```

## Stack

| Layer | Technology |
|---|---|
| UI | React, Vite, TypeScript |
| AI | Google GenAI / Gemini |
| API | Express |
| Data | Firebase |
| Styling | Tailwind CSS |
| Runtime | Bun 1.4.2 |
| Validation | TypeScript |
| Delivery | GitHub Actions |

## Repository map

```text
src/                    # React application
server/                 # AI and business logic
shared/                 # Shared application types
public/                 # Static assets
server.ts               # Express entrypoint
vite.config.ts          # Vite configuration
bun.lock                # Reproducible dependency graph
firestore.rules         # Firebase authorization rules
.github/workflows/      # CI and security verification
```

## Quick start

Prerequisites: Bun 1.4.2 and configured Firebase/Gemini access.

```bash
git clone https://github.com/AloneRider-pixel/Leadpilot-AI.git
cd Leadpilot-AI
bun ci
bun run lint
bun run build
bun run dev
```

Health endpoint: `GET /api/health`.

Keep Gemini credentials server-side and never commit live Firebase or provider credentials.

## Verification

```bash
bun ci
bun run lint
bun test
bun run build
bun audit --audit-level=high
```

CI runs all of it: type safety, the unit test suite, the production build and, where configured, CodeQL, dependency vulnerability and Scorecard analysis.

## Tests

`bun test` runs the suite in `tests/` with no network access and no provider key:

| File | What it covers |
|---|---|
| `tests/formatters.test.ts` | the Indian-format helpers: crore and lakh rendering, zero and missing input, date and relative-time formatting, badge classes |
| `tests/scoring.test.ts` | `calculateDeterministicScore` and `validateLeadAnalysis`: the HOT/WARM/COLD thresholds, every component's cap, out-of-range clamping, and that empty entries are dropped from the signal lists |
| `tests/keyBoundary.test.ts` | the server trust boundary: analysis fails with a named, diagnosable error when no provider key is configured, and deterministic scoring never touches the environment |

Every test runs against mocks and fixtures. None of them calls a model provider, so the suite is safe in CI and costs nothing to run.

One build note: the test files are run by Bun and excluded from the app's `tsc --noEmit` check (`tsconfig.json` excludes `tests/`), because Bun's test globals have no type package installed here. The application code is type-checked; the test files are transpiled and executed, not type-checked.

What the suite does not prove: the key-boundary tests show that analysis fails loudly when no provider key is configured, and that deterministic scoring never reads the environment. They do not assert that provider credentials are absent from every HTTP response, because that needs a mocked provider injected end to end. The server boundary is where that guarantee lives; treat it as a design boundary with tests either side of it, not as a claim this suite has verified.

## Security model

Treat lead records, transcripts, property context, user input, external provider data, and model output as untrusted application data. Validate request shapes at the server boundary and preserve Firebase security rules when changing data access.

## Evaluation integrity

Do not present deterministic fixtures or synthetic examples as AI-quality or production performance results. Any quantitative claim should identify its dataset, configuration, environment, measurement method, and producing commit.

## Documentation and contribution

Prefer small reviewable changes. Keep `package.json` and `bun.lock` synchronized, preserve server-side secret boundaries, and keep CI deterministic.

## License

MIT
