const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const packageJsonPath = path.join(root, "package.json");

const errors = [];
const warnings = [];

const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

let packageJson;
try {
    packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
} catch (error) {
    console.error("Failed to read package.json:", error.message);
    process.exit(1);
}

const themes = packageJson?.contributes?.themes;
if (!Array.isArray(themes) || themes.length === 0) {
    fail("No themes found in package.json contributes.themes.");
}

if (Array.isArray(themes)) {
    themes.forEach((theme, index) => {
        const label = theme?.label ?? `Theme #${index + 1}`;
        const themePath = theme?.path;

        if (!theme?.label) {
            fail(`Missing label for theme at index ${index}.`);
        }

        if (!themePath || typeof themePath !== "string") {
            fail(`Missing path for theme "${label}".`);
            return;
        }

        const resolvedPath = path.join(root, themePath);
        if (!fs.existsSync(resolvedPath)) {
            fail(`Theme file not found for "${label}": ${themePath}`);
            return;
        }

        let themeJson;
        try {
            themeJson = JSON.parse(fs.readFileSync(resolvedPath, "utf8"));
        } catch (error) {
            fail(`Theme "${label}" has invalid JSON: ${error.message}`);
            return;
        }

        if (!themeJson.name) {
            fail(`Theme "${label}" is missing a name field.`);
        }

        const allowedTypes = new Set(["dark", "light", "hc-black", "hc-light"]);
        if (!themeJson.type || !allowedTypes.has(themeJson.type)) {
            fail(`Theme "${label}" has an invalid type. Expected one of: ${[...allowedTypes].join(", ")}.`);
        }

        if (!themeJson.colors || typeof themeJson.colors !== "object") {
            fail(`Theme "${label}" is missing a colors object.`);
        } else if (Object.keys(themeJson.colors).length === 0) {
            fail(`Theme "${label}" has an empty colors object.`);
        }

        if (themeJson.tokenColors && !Array.isArray(themeJson.tokenColors)) {
            warn(`Theme "${label}" has tokenColors that are not an array.`);
        }
    });
}

if (warnings.length > 0) {
    console.warn("Theme validation warnings:");
    warnings.forEach((warning) => console.warn(`- ${warning}`));
}

if (errors.length > 0) {
    console.error("Theme validation failed:");
    errors.forEach((error) => console.error(`- ${error}`));
    process.exit(1);
}

console.log(`Theme validation passed (${themes.length} theme${themes.length === 1 ? "" : "s"}).`);
