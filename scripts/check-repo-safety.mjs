import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_PATHS = [
	".github",
	"app",
	"components",
	"data",
	"lib",
	"scripts",
	"types",
	"package.json",
	"package-lock.json",
	"tsconfig.json",
	"next.config.ts",
	"eslint.config.mjs",
];

const TEXT_FILE_EXTENSIONS = new Set([
	".css",
	".js",
	".json",
	".md",
	".mjs",
	".ts",
	".tsx",
	".yml",
	".yaml",
]);

const CODE_FILE_EXTENSIONS = new Set([
	".js",
	".json",
	".mjs",
	".ts",
	".tsx",
	".yml",
	".yaml",
]);

const IGNORED_DIRECTORIES = new Set([
	".git",
	".next",
	"node_modules",
]);

const BIDI_CONTROL_REGEX = /[\u202A-\u202E\u2066-\u2069]/g;
const ZERO_WIDTH_REGEX = /[\u200B-\u200D\u2060\uFEFF]/g;

const SUSPICIOUS_PATTERNS = [
	{ name: "eval()", regex: /\beval\s*\(/g },
	{ name: "new Function()", regex: /\bnew\s+Function\s*\(/g },
	{ name: "child_process", regex: /\b(?:node:)?child_process\b/g },
	{ name: "exec()", regex: /(?<![\w$.])exec(?:File|Sync)?\s*\(/g },
	{ name: "spawn()", regex: /(?<![\w$.])spawn(?:Sync)?\s*\(/g },
];

const SUSPICIOUS_PATTERN_ALLOWLIST = new Set([
	"scripts/check-repo-safety.mjs",
]);

function getLineAndColumn(source, index) {
	const lines = source.slice(0, index).split("\n");
	const line = lines.length;
	const column = lines.at(-1).length + 1;
	return { line, column };
}

function collectMatches(source, regex) {
	const matches = [];
	for (const match of source.matchAll(regex)) {
		if (match.index === undefined) continue;
		matches.push({
			index: match.index,
			value: match[0],
		});
	}
	return matches;
}

async function walk(entryPath, results) {
	const absolutePath = path.join(ROOT, entryPath);
	const entryStat = await stat(absolutePath);

	if (entryStat.isDirectory()) {
		for (const child of await readdir(absolutePath, { withFileTypes: true })) {
			if (child.isDirectory() && IGNORED_DIRECTORIES.has(child.name)) continue;
			await walk(path.join(entryPath, child.name), results);
		}
		return;
	}

	const extension = path.extname(entryPath);
	if (!TEXT_FILE_EXTENSIONS.has(extension) && !path.basename(entryPath).startsWith(".")) {
		return;
	}

	results.push(entryPath.replace(/\\/g, "/"));
}

async function getFilesToScan() {
	const files = [];
	for (const entry of SCAN_PATHS) {
		try {
			await walk(entry, files);
		} catch {
			// Ignore missing optional paths.
		}
	}
	return files.sort();
}

function printFinding(relativePath, source, match, label) {
	const { line, column } = getLineAndColumn(source, match.index);
	console.error(`- ${relativePath}:${line}:${column} ${label}`);
}

function isAllowedHiddenCharacter(source, match) {
	return match.index === 0 && match.value === "\uFEFF";
}

async function main() {
	const files = await getFilesToScan();
	let hasFindings = false;

	for (const relativePath of files) {
		const absolutePath = path.join(ROOT, relativePath);
		const source = await readFile(absolutePath, "utf8");

		for (const match of collectMatches(source, BIDI_CONTROL_REGEX)) {
			hasFindings = true;
			printFinding(relativePath, source, match, "contains bidirectional control characters");
		}

		for (const match of collectMatches(source, ZERO_WIDTH_REGEX)) {
			if (isAllowedHiddenCharacter(source, match)) continue;
			hasFindings = true;
			printFinding(relativePath, source, match, "contains zero-width or hidden characters");
		}

		if (!CODE_FILE_EXTENSIONS.has(path.extname(relativePath))) continue;
		if (SUSPICIOUS_PATTERN_ALLOWLIST.has(relativePath)) continue;

		for (const pattern of SUSPICIOUS_PATTERNS) {
			for (const match of collectMatches(source, pattern.regex)) {
				hasFindings = true;
				printFinding(relativePath, source, match, `uses suspicious pattern ${pattern.name}`);
			}
		}
	}

	if (hasFindings) {
		console.error("\nRepository safety check failed.");
		console.error("Review the findings above before merging or installing with scripts enabled.");
		process.exit(1);
	}

	console.log("Repository safety check passed.");
}

await main();
