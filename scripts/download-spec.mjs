import 'dotenv/config';
import { writeFileSync, mkdirSync } from 'fs';

// The OpenAPI bundles the api2 gateway publishes, one per API reference (EAS-18093). Override the host with
// EASYDMARC_OPENAPI_BASE_URL, e.g. https://testapi.easydmarc.am/openapi for stage.
const BUNDLES = ['easydmarc-platform-api', 'easydmarc-previous-platform-api', 'easydmarc-partner-api'];
const base = (process.env.EASYDMARC_OPENAPI_BASE_URL || 'https://api2.easydmarc.com/openapi').replace(/\/+$/, '');

mkdirSync('specs', { recursive: true });
for (const bundle of BUNDLES) {
  const url = `${base}/${bundle}.json`;
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
    process.exit(1);
  }
  const spec = await response.json();
  if (!spec.paths || !Object.keys(spec.paths).length) {
    console.error(`${url} has no paths; refusing to publish an empty reference`);
    process.exit(1);
  }
  writeFileSync(`specs/${bundle}.json`, JSON.stringify(spec, null, 2) + '\n');
  console.log(`Saved ${url} to specs/${bundle}.json (${Object.keys(spec.paths).length} paths)`);
}
