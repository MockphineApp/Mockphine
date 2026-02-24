# Mockphine

Local API mocking for small dev + QE teams.

Mock what blocks you, pass through what is ready, and see exactly what served each response.

- Website: https://mockphine.com/
- Docs: https://docs.mockphine.com/

## Best for

- Teams of 1-10 building web/mobile apps with evolving backends
- Frontend + QA/QE/SDET workflows that need repeatable local API behavior
- Projects where staging is unstable and test environments are hard to trust

## Core capabilities

- Controlled passthrough per endpoint (`STRICT` fail-fast or `FALLBACK` forward)
- Live "served-by" visibility: `mock`, `passthrough`, `strict_404`, `passthrough_error`
- Per-endpoint delay and failure simulation for resilience testing
- Deterministic path/query matching for repeatable behavior
- Export/import workspaces and packs for shared dev/QA setups

## Common use cases

- Frontend development before backend readiness
- Stable local integration testing for daily regression
- Testing retries, error states, and slow API handling
- Reproducing bugs with deterministic API scenarios

## Repository scope

This repo hosts release tooling and the public issue tracker for Mockphine. Application source code is in a separate private repository.

## Support

Use GitHub Issues to report bugs or request features. Include logs and screenshots when possible.

## Screenshots

Product screenshots and visual assets belong in `screenshots/`.

## Updater integration (external app)

- Embed updater public key in `src-tauri/tauri.conf.json` at `plugins.updater.pubkey`.
- Set updater endpoint to `https://github.com/MockphineApp/Mockphine/releases/latest/download/latest.json`.
- After `download_and_install`, request app restart.

## Release workflow

- Build macOS `.app.tar.gz` artifacts (arm64 and x86_64) in the app repo or CI.
- Trigger the GitHub Actions workflow with tag, version, and artifact URLs.
- Provide `TAURI_PRIVATE_KEY` and `TAURI_PRIVATE_KEY_PASSWORD` secrets in this repo.

## Local `latest.json` generation

- `bun install`
- `bun run release:latest-json -- --version X.Y.Z --product-name Mockphine --tag vX.Y.Z --bundle-dir /path/to/artifacts`
