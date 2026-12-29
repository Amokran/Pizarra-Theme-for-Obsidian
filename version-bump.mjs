import { readFileSync, writeFileSync } from "node:fs";

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), "utf8"));
const save = (file, data) =>
	writeFileSync(new URL(file, import.meta.url), JSON.stringify(data, null, "\t") + "\n");

function fail(message) {
	console.error(message);
	process.exit(1);
}

function parts(version) {
	if (typeof version !== "string" || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version))
		fail("Expected x.y.z, received " + version);
	const numbers = version.split(".").map(Number);
	if (!numbers.every(Number.isSafeInteger)) fail("Version component too large");
	return numbers;
}

function compare(a, b) {
	const [x, y, z] = parts(a);
	const [i, j, k] = parts(b);
	return x - i || y - j || z - k;
}

const [command, minimum, ...extra] = process.argv.slice(2);
const index = ["major", "minor", "patch"].indexOf(command);
const npm = command === "--npm";
if (extra.length || (index < 0 && (minimum !== undefined || (!npm && command !== "--check"))))
	fail("Usage: node version-bump.mjs --check | major|minor|patch [minAppVersion]");

const pkg = read("package.json");
const manifest = read("manifest.json");
const history = read("versions.json");
const current = manifest.version;
const numbers = parts(current);
parts(manifest.minAppVersion);
if (!history || typeof history !== "object" || Array.isArray(history)) fail("Invalid versions.json");
for (const [version, required] of Object.entries(history)) {
	parts(required);
	if (compare(version, current) > 0) fail("History is ahead of manifest.json");
}
if (history[current] !== manifest.minAppVersion) fail("Compatibility mismatch in versions.json");
if (!npm && pkg.version !== current) fail("Version mismatch in package.json");
if (command === "--check") {
	console.log(manifest.name, current, "requires Obsidian", manifest.minAppVersion);
	process.exit(0);
}

// npm version has already updated package.json when its version hook runs.
let next = pkg.version;
if (!npm) {
	numbers[index]++;
	numbers.fill(0, index + 1);
	next = numbers.join(".");
}
if (compare(next, current) <= 0) fail("New version must be higher than " + current);
const required = minimum ?? manifest.minAppVersion;
parts(required);

if (!npm) save("package.json", { ...pkg, version: next });
save("manifest.json", { ...manifest, version: next, minAppVersion: required });
save("versions.json", { ...history, [next]: required });
console.log(manifest.name, next, "requires Obsidian", required);
