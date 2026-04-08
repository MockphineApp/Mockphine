import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const args = process.argv.slice(2);

const argValue = (key) => {
  const index = args.indexOf(`--${key}`);
  if (index === -1) return undefined;
  const value = args[index + 1];
  if (value === undefined || value === "") return undefined;
  return value;
};

const version = argValue("version");
const productName = argValue("product-name");
const tag = argValue("tag");
const bundleDirArg = argValue("bundle-dir");

if (!version || !productName || !tag || !bundleDirArg) {
  throw new Error("--version, --product-name, --tag, and --bundle-dir are required");
}

const baseUrl =
  argValue("base-url") ??
  `https://github.com/MockphineApp/Mockphine/releases/download/${tag}`;
const outPath = resolve(rootDir, argValue("out") ?? "latest.json");
const notes = argValue("notes") ?? `${productName} ${version}`;
const pubDate = argValue("pub-date") ?? new Date().toISOString();

const keyPath = argValue("key-path") ?? process.env.TAURI_PRIVATE_KEY_PATH;
const key = argValue("key") ?? process.env.TAURI_PRIVATE_KEY;
const password = argValue("password") ?? process.env.TAURI_PRIVATE_KEY_PASSWORD;

if (!keyPath && !key) {
  throw new Error("private key is required via --key-path or --key or TAURI_PRIVATE_KEY");
}

const bundleDir = resolve(rootDir, bundleDirArg);
const artifactPaths = readdirSync(bundleDir)
  .filter((file) => file.endsWith(".app.tar.gz"))
  .map((file) => join(bundleDir, file));

if (artifactPaths.length === 0) {
  throw new Error(`no .app.tar.gz files found in ${bundleDir}`);
}

const targetForFile = (file) => {
  const name = file.toLowerCase();
  if (name.includes("aarch64") || name.includes("arm64")) return "darwin-aarch64";
  if (name.includes("x86_64") || name.includes("x64")) return "darwin-x86_64";
  return undefined;
};

const tauriBin = join(rootDir, "node_modules", ".bin", "tauri");

const signFile = (filePath) => {
  const signArgs = ["signer", "sign", filePath];
  if (keyPath) signArgs.push("-f", keyPath);
  if (key) signArgs.push("-k", key);
  if (password) signArgs.push("-p", password);
  const output = execFileSync(tauriBin, signArgs, {
    cwd: rootDir,
    encoding: "utf8",
    env: process.env,
  })
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const publicIndex = output.findIndex((line) =>
    line.toLowerCase().startsWith("public signature:"),
  );
  if (publicIndex !== -1) {
    const candidate = output[publicIndex + 1];
    if (candidate) return candidate;
  }
  const signatureLine = output.find((line) =>
    line.toLowerCase().startsWith("signature:"),
  );
  if (signatureLine) return signatureLine.split(":").slice(1).join(":").trim();
  return output.at(-1);
};

const platforms = {};
for (const filePath of artifactPaths) {
  const target = targetForFile(filePath);
  if (!target) continue;
  const signature = signFile(filePath);
  if (!signature) {
    throw new Error(`signature not found for ${basename(filePath)}`);
  }
  platforms[target] = {
    signature,
    url: `${baseUrl}/${basename(filePath)}`,
  };
}

const requiredTargets = ["darwin-aarch64", "darwin-x86_64"];
const missingTargets = requiredTargets.filter((target) => !platforms[target]);
if (missingTargets.length > 0) {
  throw new Error(`missing targets: ${missingTargets.join(", ")}`);
}

const latest = {
  version,
  notes,
  pub_date: pubDate,
  platforms,
};

writeFileSync(outPath, JSON.stringify(latest, null, 2));
process.stdout.write(`${outPath}\n`);
