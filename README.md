<p align="center">
  <a href="https://easydmarc.com">
    <img src="static/img/logo.svg" alt="EasyDMARC" width="280" />
  </a>
</p>

<h3 align="center">EasyDMARC Public API Documentation</h3>

<p align="center">
  Integrate email authentication, DNS lookups, DMARC reporting, and multi-tenant organization management into your applications.
</p>

<p align="center">
  <a href="https://developers.easydmarc.com"><strong>Documentation</strong></a> &middot;
  <a href="https://easydmarc.com"><strong>Website</strong></a> &middot;
  <a href="https://easydmarc.com/blog/category/blog"><strong>Blog</strong></a> &middot;
  <a href="https://academy.easydmarc.com"><strong>Academy</strong></a> &middot;
  <a href="https://status.easydmarc.com"><strong>Status</strong></a>
</p>

---

## API Features

- **DNS Lookups** — Query A, AAAA, MX, NS, PTR, TXT, CNAME, DMARC, DKIM, SPF, and BIMI records. Single and batch lookups supported.
- **Aggregate Reports (RUA)** — Access DMARC aggregate report data, authentication pass rates, email volume analytics, and compliance reporting.
- **Failure Reports (RUF)** — Retrieve forensic failure report data with detailed per-message authentication results.
- **Domains** — Add, update, verify, and manage domains and domain groups. Monitor setup status and organize domains across accounts.
- **Organizations** — Create, list, update, and delete organizations for multi-tenant partner management.
- **Billing & Subscriptions** — List plans, manage subscriptions, handle renewals, and assign pricing tiers.
- **Authentication** — Generate magic links for secure passwordless SSO login flows.
- **Users** — Create and manage user accounts, update personal info, and control access.
- **Webhooks** — Create, update, delete, and monitor webhook deliveries for real-time event notifications.

## Preview site (stage and dev)

This fork is the internal preview of the docs, published to [developers.easydmarc.am](https://developers.easydmarc.am)
from GitHub Pages. It is rebuilt on every push to `main`, on a manual run, and every six hours, from the live
bundles the stage API gateway (`testapi.easydmarc.am`) generates from its own routes:

| Section               | Spec                                                                          |
|-----------------------|-------------------------------------------------------------------------------|
| Platform API          | `https://testapi.easydmarc.am/openapi/easydmarc-platform-api.json`            |
| Previous Platform API | `https://testapi.easydmarc.am/openapi/easydmarc-previous-platform-api.json`   |
| Partner API           | `https://testapi.easydmarc.am/openapi/easydmarc-partner-api.json`             |
| API (dev)             | `https://testapi.easydmarc.am/openapi/easydmarc-public-api-dev.json` (`/dev/v1/...`, routes labelled `env=dev`) |

Every section is served by the stage gateway host, so "Try it" calls run against stage or dev, never production.

The spec host is the repository variable `EASYDMARC_OPENAPI_BASE_URL` (`https://testapi.easydmarc.am/openapi`), and
the dev spec is `EASYDMARC_DEV_API_SPEC_URL`; `.github/workflows/deploy.yml` reads both. The workflow downloads the
specs, runs `docusaurus clean-api-docs all` (the plugin never overwrites an existing `sidebar.ts`, so without this
step new endpoints never reach the sidebar) and regenerates.

## OpenAPI Specification

The OpenAPI specs are in [`specs/`](specs/): [Platform API](specs/easydmarc-platform-api.json), [Previous Platform API](specs/easydmarc-previous-platform-api.json) and [Partner API](specs/easydmarc-partner-api.json).

## Quick Start

```bash
curl -X GET "https://api2.easydmarc.com/v1/dns-lookup/dmarc?domain=example.com" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

All requests use the base URL `https://api2.easydmarc.com` over HTTPS with `Authorization: Bearer <token>` header. Responses are JSON.

---

## Development

This documentation site is built with [Docusaurus](https://docusaurus.io/) and [docusaurus-openapi-docs](https://github.com/PaloAltoNetworks/docusaurus-openapi-docs).

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18.0

### Setup

```bash
npm install
```

Optionally, create a `.env` file to download the specs from another host:

```
EASYDMARC_OPENAPI_BASE_URL=https://api2.easydmarc.com/openapi   # optional; e.g. https://testapi.easydmarc.am/openapi for stage
```

### Generate API Docs

Download the three OpenAPI specs (one per API reference) and generate their documentation pages:

```bash
npm run gen
```

This will:
1. Download the gateway's bundles `easydmarc-platform-api`, `easydmarc-previous-platform-api` and `easydmarc-partner-api`
   from `https://api2.easydmarc.com/openapi/` (override with `EASYDMARC_OPENAPI_BASE_URL`) to `specs/`
2. Clean previously generated API docs
3. Generate fresh documentation in `docs/platform-api/`, `docs/previous-platform-api/` and `docs/partner-api/`

| Reference | For | Spec |
| --- | --- | --- |
| Platform API | organizations on the new platform (workspaces) | `specs/easydmarc-platform-api.json` |
| Previous Platform API | organizations on the previous platform (domain groups) | `specs/easydmarc-previous-platform-api.json` |
| Partner API | partners: organizations, users, billing | `specs/easydmarc-partner-api.json` |

Old `/public-api/...` page URLs redirect to their new place (`plugin-client-redirects` in `docusaurus.config.ts`).

### Local Development

```bash
npm start
```

### Production Build

```bash
npm run build
npm run serve
```

### Project Structure

```
├── docs/
│   ├── platform-api/          # Generated: Platform API reference
│   ├── previous-platform-api/ # Generated: Previous Platform API reference
│   └── partner-api/           # Generated: Partner API reference
├── scripts/
│   └── download-spec.mjs  # Downloads the three OpenAPI specs from the gateway
├── specs/
│   └── easydmarc-*-api.json   # One OpenAPI spec per reference
├── src/
│   └── css/               # Custom styles
├── static/                # Static assets (images, favicon)
├── docusaurus.config.ts   # Docusaurus configuration
└── sidebars.ts            # Sidebar configuration
```

---

## License

Copyright © EasyDMARC, Inc. All rights reserved.