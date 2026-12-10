import 'dotenv/config';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs';

// The OpenAPI bundles the api2 gateway publishes, one per API reference (EAS-18093). Override the host with
// EASYDMARC_OPENAPI_BASE_URL, e.g. https://testapi.easydmarc.am/openapi for stage.
const BUNDLES = ['easydmarc-platform-api', 'easydmarc-previous-platform-api', 'easydmarc-partner-api'];
const base = (process.env.EASYDMARC_OPENAPI_BASE_URL || 'https://api2.easydmarc.com/openapi').replace(/\/+$/, '');

// Stage preview only: testapi.easydmarc.am answers 403 to GitHub's runners. With EASYDMARC_SPECS_FALLBACK=committed
// a refused download keeps the copy committed under specs/ (refreshed from a machine that can reach stage) instead
// of failing the build. The log says which reference came from the commit.
const useCommittedOnFailure = process.env.EASYDMARC_SPECS_FALLBACK === 'committed';

function keepCommitted(file, reason) {
  if (!useCommittedOnFailure || !existsSync(file)) {
    console.error(reason);
    process.exit(1);
  }
  const spec = JSON.parse(readFileSync(file, 'utf8'));
  if (spec.paths && !Object.keys(spec.paths).length) {
    console.error(`${reason}; the committed ${file} has no paths either`);
    process.exit(1);
  }
  console.warn(`${reason}; keeping the committed ${file}${spec.paths ? ` (${Object.keys(spec.paths).length} paths)` : ''}`);
}

async function download(url) {
  try {
    return await fetch(url);
  } catch (error) {
    return { ok: false, status: 'network error', statusText: error.message };
  }
}

mkdirSync('specs', { recursive: true });
for (const bundle of BUNDLES) {
  const url = `${base}/${bundle}.json`;
  const file = `specs/${bundle}.json`;
  const response = await download(url);
  if (!response.ok) {
    keepCommitted(file, `Failed to download ${url}: ${response.status} ${response.statusText}`);
    continue;
  }
  const spec = await response.json();
  if (!spec.paths || !Object.keys(spec.paths).length) {
    console.error(`${url} has no paths; refusing to publish an empty reference`);
    process.exit(1);
  }
  // Stage preview only: the stage superset carries each route under /v1, /dev and /development, so its operation ids
  // are suffixed (_2, _3) to stay unique. A bundle keeps only /v1; drop the suffix where the plain id is free, so
  // the page URLs match production's.
  const ops = Object.values(spec.paths).flatMap((item) => Object.values(item).filter((op) => op?.operationId));
  const used = new Set(ops.map((op) => op.operationId));
  for (const op of ops) {
    const plain = op.operationId.replace(/_\d+$/, '');
    if (plain !== op.operationId && !used.has(plain)) {
      used.delete(op.operationId);
      used.add(plain);
      op.operationId = plain;
    }
  }
  writeFileSync(file, JSON.stringify(spec, null, 2) + '\n');
  console.log(`Saved ${url} to ${file} (${Object.keys(spec.paths).length} paths)`);
}

// Stage preview only: the gateway's dev namespace (routes labelled env=dev), shown as "API (dev)".
if (process.env.EASYDMARC_DEV_API_SPEC_URL) {
  const file = 'specs/easydmarc-openapi-dev.json';
  const response = await download(process.env.EASYDMARC_DEV_API_SPEC_URL);
  if (!response.ok) {
    keepCommitted(file, `Failed to download the dev spec: ${response.status} ${response.statusText}`);
  } else {
    writeFileSync(file, await response.text());
    console.log(`Saved the dev spec to ${file}`);
  }
}
