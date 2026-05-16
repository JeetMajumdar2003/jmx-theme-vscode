# Contributing

Thanks for your interest in improving JMX Theme! This guide explains how to get started and submit high-quality changes.

## Development setup

### Prerequisites

- Node.js 18+ (or 20)
- npm
- VS Code 1.70+

### Install dependencies

1. Clone the repository.
2. Install dependencies.

### Validate themes

Run the validation script to ensure all theme JSON files are well-formed.

### Preview changes

1. Open the repo in VS Code.
2. Press `F5` to launch the Extension Development Host.
3. In the new window, select a JMX theme and verify your changes.

## Theme guidelines

- Keep JSON valid (no trailing commas).
- Ensure the `name` field in each theme matches the label in `package.json`.
- Favor accessible contrast for syntax, diagnostics, and UI elements.
- Update `README.md` if you add or rename themes.

## Submitting a pull request

1. Create a feature branch.
2. Make your changes with clear, focused commits.
3. Run the validation script before submitting.
4. Open a PR and describe the change, including screenshots if you adjusted colors.

## Reporting issues

Use the issue templates to report bugs or request features. Include steps to reproduce and screenshots when possible.
