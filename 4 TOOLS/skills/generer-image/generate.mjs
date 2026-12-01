#!/usr/bin/env node
/**
 * Génère une image via OpenRouter ou l'API Google directe en fallback.
 *
 * Usage:
 *   node generate.mjs "prompt" [options]
 *
 * Options:
 *   --output, -o DIR       Dossier de sortie (défaut: dossier courant)
 *   --ratio, -r RATIO      Ratio d'aspect (défaut: 16:9)
 *   --resolution, -res     Résolution: 512, 1K, 2K, 4K (défaut: 1K)
 *   --model, -m MODEL      Modèle (défaut: google/gemini-3.1-flash-image,
 *                           ou google/gemini-3-pro-image si --reference)
 *   --quality, -q          Qualité: low, medium, high, auto (défaut: auto)
 *   --reference, -ref PATH Photo de référence (répétable). Bascule auto en mode
 *                           identity preservation (Nano Banana Pro).
 *   --google               Forcer l'API Google directe (ignore OpenRouter)
 *   --no-open              Ne pas ouvrir l'image après génération
 *   --name, -n NAME        Nom du fichier (sans extension, défaut: horodatage)
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve, extname } from "node:path";
import { execSync } from "node:child_process";

const DEFAULT_MODEL = "google/gemini-3.1-flash-image";
const DEFAULT_MODEL_IDENTITY = "google/gemini-3-pro-image";

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args[0].startsWith("-")) {
    console.error("Usage: node generate.mjs \"prompt\" [--output DIR] [--ratio 1:1] [--model slug] [--quality high] [--reference photo.jpg] [--google] [--no-open] [--name nom]");
    process.exit(1);
  }

  const opts = { prompt: args[0], references: [] };
  for (let i = 1; i < args.length; i++) {
    switch (args[i]) {
      case "--output":
      case "-o":
        opts.output = args[++i];
        break;
      case "--ratio":
      case "-r":
        opts.ratio = args[++i];
        break;
      case "--resolution":
      case "-res":
        opts.resolution = args[++i];
        break;
      case "--model":
      case "-m":
        opts.model = args[++i];
        break;
      case "--quality":
      case "-q":
        opts.quality = args[++i];
        break;
      case "--reference":
      case "-ref":
        opts.references.push(args[++i]);
        break;
      case "--google":
        opts.google = true;
        break;
      case "--name":
      case "-n":
        opts.name = args[++i];
        break;
      case "--no-open":
        opts.noOpen = true;
        break;
    }
  }
  return opts;
}

function readAuth() {
  const authPath = join(homedir(), ".local", "share", "opencode", "auth.json");
  return JSON.parse(readFileSync(authPath, "utf-8"));
}

function getOpenRouterKey() {
  const key = readAuth()?.openrouter?.key;
  if (!key) throw new Error("Clé OpenRouter absente de auth.json");
  return key;
}

function getGoogleKey() {
  const key = readAuth()?.google?.key;
  if (!key) throw new Error("Clé Google absente de auth.json");
  return key;
}

function getMimeType(path) {
  const ext = extname(path).toLowerCase();
  const mimeMap = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".avif": "image/avif",
    ".heic": "image/heic",
    ".heif": "image/heif",
  };
  return mimeMap[ext] || "image/jpeg";
}

function loadReferences(paths) {
  return paths.map((p) => {
    const resolved = resolve(p);
    if (!existsSync(resolved)) throw new Error(`Fichier introuvable: ${resolved}`);
    const mime = getMimeType(resolved);
    const data = readFileSync(resolved);
    const kb = (data.length / 1024).toFixed(0);
    console.error(`  Référence chargée: ${p} (${kb} KB, ${mime})`);
    return { path: resolved, mime, data, b64: data.toString("base64") };
  });
}

function modelName(resolvedModel) {
  return resolvedModel.startsWith("google/") ? resolvedModel.slice(7) : resolvedModel;
}

// ─── OpenRouter ──────────────────────────────────────────────

async function viaOpenRouter(opts, model, refs, key) {
  const payload = {
    model,
    prompt: opts.prompt,
  };

  if (model.startsWith("google/gemini") || model.startsWith("openai/")) {
    payload.aspect_ratio = opts.ratio || "16:9";
    if (model.startsWith("google/gemini") && !model.includes("pro-image")) {
      payload.resolution = opts.resolution || "1K";
    }
  }
  if (opts.quality && opts.quality !== "auto") payload.quality = opts.quality;

  if (refs.length > 0) {
    payload.input_references = refs.map((r) => ({
      type: "image_url",
      image_url: { url: `data:${r.mime};base64,${r.b64}` },
    }));
  }

  const refInfo = refs.length > 0 ? ` (${refs.length} ref(s))` : "";
  console.error(`[OpenRouter] ${model} (${opts.ratio || "16:9"})${refInfo}...`);

  const resp = await fetch("https://openrouter.ai/api/v1/images", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`OpenRouter API ${resp.status}: ${body}`);
  }

  const result = await resp.json();
  const cost = result.usage?.cost;
  if (cost != null) console.error(`Coût estimé : $${cost.toFixed(4)}`);

  if (!result.data?.length) throw new Error("OpenRouter n'a retourné aucune image");

  return result.data.map((item) => ({
    b64: item.b64_json || item.b64Json,
    mime: item.media_type || "",
  }));
}

// ─── Google direct ───────────────────────────────────────────

async function viaGoogle(opts, model, refs, key) {
  const parts = [{ text: opts.prompt }];

  for (const ref of refs) {
    parts.push({
      inlineData: { mimeType: ref.mime, data: ref.b64 },
    });
  }

  const imageConfig = { aspectRatio: opts.ratio || "16:9" };
  if (opts.resolution && !model.includes("pro-image")) {
    imageConfig.imageSize = opts.resolution;
  }

  const body = {
    contents: [{ parts }],
    generationConfig: { imageConfig },
  };

  const refInfo = refs.length > 0 ? ` (${refs.length} ref(s))` : "";
  console.error(`[Google direct] ${model} (${opts.ratio || "16:9"})${refInfo}...`);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Google API ${resp.status}: ${text}`);
  }

  const result = await resp.json();
  const partsOut = result.candidates?.[0]?.content?.parts;
  if (!partsOut) throw new Error("Google n'a retourné aucune réponse");

  const images = [];
  for (const part of partsOut) {
    const inline = part.inlineData;
    if (inline && inline.mimeType?.startsWith("image/")) {
      images.push({ b64: inline.data, mime: inline.mimeType });
    }
  }

  if (images.length === 0) throw new Error("Google n'a retourné aucune image");

  return images;
}

// ─── Sauvegarde ──────────────────────────────────────────────

function getExt(mime) {
  if (mime.includes("jpeg") || mime.includes("jpg")) return "jpg";
  if (mime.includes("webp")) return "webp";
  if (mime.includes("svg")) return "svg";
  return "png";
}

function saveImages(images, outputDir, baseName, noOpen) {
  mkdirSync(outputDir, { recursive: true });
  const saved = [];

  images.forEach((img, i) => {
    const suffix = images.length > 1 ? `-${i + 1}` : "";
    const filepath = join(outputDir, `${baseName}${suffix}.${getExt(img.mime)}`);
    writeFileSync(filepath, Buffer.from(img.b64, "base64"));
    console.log(filepath);
    saved.push(filepath);
  });

  if (!noOpen && saved.length > 0) {
    execSync(`open "${saved[0]}"`);
    if (saved.length > 1) saved.slice(1).forEach((p) => execSync(`open "${p}"`));
  }

  console.error(`\n${saved.length} image(s) sauvegardée(s) dans ${outputDir}`);
}

// ─── Main ────────────────────────────────────────────────────

try {
  const opts = parseArgs();
  const model = opts.model || (opts.references.length > 0 ? DEFAULT_MODEL_IDENTITY : DEFAULT_MODEL);
  const refs = loadReferences(opts.references);

  const ts = new Date().toISOString().replace(/[-:]/g, "").replace(/\..+/, "").replace("T", "-");
  const baseName = opts.name || `visuel-${ts}`;
  const outDir = resolve(opts.output || ".");

  let images;

  if (opts.google) {
    images = await viaGoogle(opts, modelName(model), refs, getGoogleKey());
  } else {
    try {
      images = await viaOpenRouter(opts, model, refs, getOpenRouterKey());
    } catch (err) {
      const isGoogleModel = model.startsWith("google/");
      if (!isGoogleModel) throw err;

      console.error(`[Fallback] OpenRouter a échoué → bascule sur Google direct`);
      console.error(`  Raison: ${err.message.split("\n")[0]}`);
      images = await viaGoogle(opts, modelName(model), refs, getGoogleKey());
    }
  }

  saveImages(images, outDir, baseName, opts.noOpen);
} catch (err) {
  console.error("ERREUR:", err.message);
  process.exit(1);
}