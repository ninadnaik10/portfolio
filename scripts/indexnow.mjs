#!/usr/bin/env node
/**
 * Ping IndexNow for one host. The key file must already be live at
 * https://<host>/<key>.txt and contain only the key.
 *
 * Usage:
 *   node scripts/indexnow.mjs <host> <key> <url> [url...]
 */

const [host, key, ...urls] = process.argv.slice(2);

if (!host || !key || urls.length === 0) {
  console.error(
    "usage: node scripts/indexnow.mjs <host> <key> <url> [url...]",
  );
  process.exit(1);
}

if (!/^[a-f0-9]{32}$/.test(key)) {
  console.error("key must be 32 lowercase hex characters");
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: urls,
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const text = await response.text();
console.log(response.status, text);
process.exit(response.status === 200 || response.status === 202 ? 0 : 1);
