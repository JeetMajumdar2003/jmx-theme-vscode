# JMX Theme – Quickstart

## Prerequisites

- Node.js 18+ (or 20)
- npm
- VS Code 1.70+

## Local setup

1. Install dependencies.
2. Run the validation script to ensure all theme files are valid.

## Preview the theme

1. Open this folder in VS Code.
2. Run the **Run Extension** launch configuration (`F5`) to start an Extension Development Host.
3. In the new window, open the Command Palette and select **Preferences: Color Theme**.
4. Pick any of the JMX themes to preview changes.

## Package a VSIX

1. Run the packaging script to generate a `.vsix` file.
2. Install it from **Extensions: Install from VSIX...** in VS Code.

## Troubleshooting

- If a theme does not appear, run **Developer: Reload Window**.
- If validation fails, check for trailing commas or missing braces in theme JSON files.
