# Mockphine Desktop

<p align="center">
  <strong>The local mock API server for teams that need speed and stability.</strong>
</p>

<p align="center">
  Build and demo against predictable APIs, then passthrough to real backends when needed.
</p>

<p align="center">
  <a href="https://mockphine.com/">Website</a>
  •
  <a href="https://docs.mockphine.com/">Documentation</a>
  •
  <a href="https://github.com/MockphineApp/Mockphine/issues">Issues</a>
</p>

## Why Mockphine

When backend environments are unstable, frontend teams lose momentum.

Mockphine gives your team a stable local API layer with full control over mock behavior and a real-backend fallback when you need real data.

Use Mockphine to:

- Keep UI development unblocked before backend completion.
- Run reliable demos without surprise API outages.
- Reproduce edge cases with deterministic responses.
- Debug request behavior from a live timeline.

## What You Get

- Local mock server with passthrough fallback.
- Endpoint modes: `mock`, `passthrough`, or `disabled`.
- Fallback modes: passthrough unmatched requests or return strict `404`.
- Live request view with headers, body, status, and timing.
- Workspace import and export for team sharing.
- Built-in packs to get started quickly.

## Download

1. Download the installer for your OS from [mockphine.com](https://mockphine.com/).
2. Install the app.
3. Launch Mockphine.

If your OS blocks the app on first launch, allow it in the system prompt and reopen the app.

## Homebrew

This repo now carries a reference cask at `Casks/mockphine.rb` based on the public GitHub release assets.

You can test it locally after cloning the repo:

```bash
brew install --cask ./Casks/mockphine.rb
mockphine --version
```

To appear on `https://formulae.brew.sh/`, the cask still needs to be submitted to `Homebrew/homebrew-cask` and merged there.

## Quick Start

1. Create a server.
2. Choose a local port (for example `3000`).
3. Set the real backend URL for passthrough.
4. Pick a fallback mode.
5. Start the server.

Call your API through:

`http://127.0.0.1:<port>`

## Create Your First Endpoint

1. Add an endpoint with method and path.
2. Set status, headers, and JSON response body.
3. Pick the endpoint mode.
4. Save and send a request.

## Modes

### Endpoint Modes

- `mock`: Return the configured mock response.
- `passthrough`: Forward the request to the real backend.
- `disabled`: Skip endpoint handling.

### Fallback Modes

- `fallback`: Unmatched requests passthrough to the real backend.
- `strict`: Unmatched requests return `404`.

## Common Use Cases

- Frontend development before backend readiness.
- Local regression testing with stable API responses.
- Testing retry flows, error handling, and latency states.
- Reproducing integration bugs with repeatable scenarios.

## Troubleshooting

- Port in use: stop the conflicting service or pick another port.
- Passthrough errors: verify backend URL and local network access.
- No requests showing: ensure the mock server is running and traffic points to the local URL.

## Repository Scope

This repository hosts release tooling, the public Homebrew cask reference, and the public issue tracker for Mockphine.

The application source code lives in a separate private repository.

## Support

Report bugs or request features via [GitHub Issues](https://github.com/MockphineApp/Mockphine/issues).

When reporting bugs, include logs, steps, and screenshots when possible.
