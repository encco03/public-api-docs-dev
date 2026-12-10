import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type { APIOptions } from "docusaurus-plugin-openapi-docs/lib/types";
import { myCustomApiMdGenerator } from "./customMdGenerators";
import { existsSync, readdirSync } from 'fs';
// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * The three API references (EAS-18093). Each spec is an OpenAPI bundle the api2 gateway publishes at
 * /openapi/<bundle>.json; `npm run download-spec` saves them under specs/ before the pages are generated.
 */
const API_REFERENCES = {
  'platform-api': { label: 'Platform API', bundle: 'easydmarc-platform-api' },
  'previous-platform-api': { label: 'Previous Platform API', bundle: 'easydmarc-previous-platform-api' },
  'partner-api': { label: 'Partner API', bundle: 'easydmarc-partner-api' },
} as const;

const apiReferenceConfig = (id: keyof typeof API_REFERENCES) =>
  ({
    label: API_REFERENCES[id].label,
    // Stage preview: the stage gateway.
    baseUrl: 'https://testapi.easydmarc.am',
    specPath: `specs/${API_REFERENCES[id].bundle}.json`,
    downloadUrl: `https://testapi.easydmarc.am/openapi/${API_REFERENCES[id].bundle}.json`,
    outputDir: `docs/${id}`,
    showExtensions: true,
    showSchemas: false,
    sidebarOptions: {
      groupPathsBy: 'tagGroup',
      categoryLinkSource: 'info',
      sidebarCollapsed: true,
      sidebarCollapsible: true,
    },
  }) satisfies Partial<APIOptions>;

/**
 * The single reference these replace lived under /public-api/. Keep its links working: an operation page moved to
 * /platform-api/ or /partner-api/, or, for what only the previous platform has, /previous-platform-api/. Its info
 * page is the Platform API's.
 */
const platformApiPages = new Set(
  existsSync('docs/platform-api')
    ? readdirSync('docs/platform-api').filter((f) => f.endsWith('.api.mdx')).map((f) => f.slice(0, -'.api.mdx'.length))
    : [],
);
const legacyApiRedirects = (existingPath: string): string[] | undefined => {
  if (existingPath === '/platform-api/easydmarc-platform-api') {
    return ['/public-api/easydmarc-api'];
  }
  const moved = existingPath.match(/^\/(platform-api|partner-api|previous-platform-api)\/(.+)$/);
  if (!moved) {
    return undefined;
  }
  // An operation in both platform references (most of them) redirects to the Platform API page; one only the
  // previous platform has (domain groups) redirects there.
  if (moved[1] === 'previous-platform-api' && platformApiPages.has(moved[2])) {
    return undefined;
  }
  return [`/public-api/${moved[2]}`];
};

const baseUrl = process.env.BASE_URL || '/';

const config: Config = {
  title: 'EasyDMARC',
  tagline: 'API Docs (stage and dev preview)',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://developers.easydmarc.am',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: baseUrl,

  organizationName: 'encco03',
  projectName: 'public-api-docs-dev',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          docItemComponent: "@theme/ApiItem", // Derived from docusaurus-theme-openapi
          routeBasePath: '/', // Serve docs at root
          // editUrl: 'https://github.com/easydmarc/public-api-docs/edit/main/',
        },
        pages: false, // Disable pages plugin
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    "docusaurus-theme-openapi-docs",
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
      },
    ],
  ],
  plugins: [
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: "api", // plugin id
        docsPluginId: "classic", // configured for preset-classic
        config: {
          'platform-api': apiReferenceConfig('platform-api'),
          'previous-platform-api': apiReferenceConfig('previous-platform-api'),
          'partner-api': apiReferenceConfig('partner-api'),
          // Dev namespace: only the routes the gateway exposes under /dev/... (labelled env=dev).
          'dev-api': {
            label: 'Dev API',
            baseUrl: 'https://testapi.easydmarc.am',
            specPath: 'specs/easydmarc-openapi-dev.json',
            downloadUrl: 'https://testapi.easydmarc.am/openapi/easydmarc-public-api-dev.json',
            outputDir: 'docs/dev-api',
            showExtensions: true,
            showSchemas: false,
            sidebarOptions: {
              groupPathsBy: 'tagGroup',
              categoryLinkSource: 'info',
              sidebarCollapsed: true,
              sidebarCollapsible: true,
            },
          } satisfies Partial<APIOptions>,
        }
      },
    ],
    ['@docusaurus/plugin-client-redirects', { createRedirects: legacyApiRedirects }],
  ],
  themeConfig: {
    // Social card (og:image / twitter:image), 1200x630 JPG: social scrapers
    // do not reliably read AVIF/WebP.
    image: 'img/easydmarc-social-card.jpg',
    navbar: {
      // title: 'EasyDMARC',
      logo: {
        alt: 'EasyDMARC',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'get-started',
          position: 'left',
          label: 'Get Started',
        },
        {
          type: 'docSidebar',
          sidebarId: 'platform-api',
          position: 'left',
          label: 'Platform API',
        },
        {
          type: 'docSidebar',
          sidebarId: 'previous-platform-api',
          position: 'left',
          label: 'Previous Platform API',
        },
        {
          type: 'docSidebar',
          sidebarId: 'partner-api',
          position: 'left',
          label: 'Partner API',
        },
        {
          type: 'docSidebar',
          sidebarId: 'dev-api',
          position: 'left',
          label: 'API (dev)',
        },
        {href: 'https://easydmarc.com/blog/category/blog', label: 'Blog', position: 'right'},
        {href: 'https://easydmarc.com/tools', label: 'Tools', position: 'right'},
        {href: 'https://github.com/encco03/public-api-docs-dev', label: 'GitHub', position: 'right'},
        {type: 'search', position: 'right'},
        {href: 'https://app.easydmarc.com/login', label: 'Log In', position: 'right'},
        {href: 'https://app.easydmarc.com/register', label: 'Sign Up Free', position: 'right', className: 'navbar-signup-btn'},
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'EasyDMARC',
        src: 'img/logo.svg',
        href: 'https://easydmarc.com',
        width: 160,
      },
      links: [
        {
          title: 'API Reference',
          items: [
            { label: 'Getting Started', to: '/platform-api/easydmarc-platform-api' },
            { label: 'DNS Lookup', to: '/previous-platform-api/dns-lookup-for-a' },
            { label: 'Aggregate Reports', to: '/platform-api/domain-reports' },
            { label: 'Organizations', to: '/partner-api/create-organization' },
            { label: 'Authentication', to: '/previous-platform-api/create-magic-link' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Academy', href: 'https://academy.easydmarc.com' },
            { label: 'Knowledge Base', href: 'https://easydmarc.com/blog/category/resources/knowledge-base' },
            { label: 'Blog', href: 'https://easydmarc.com/blog/category/blog' },
            { label: 'Free Tools', href: 'https://easydmarc.com/tools' },
            { label: 'Status Page', href: 'https://status.easydmarc.com' },
          ],
        },
        {
          title: 'Company',
          items: [
            { label: 'About EasyDMARC', href: 'https://easydmarc.com' },
            { label: 'EasySender', href: 'https://easydmarc.com/easysender' },
            { label: 'Trust Center', href: 'https://easydmarc.com/trust' },
            { label: 'Careers', href: 'https://easydmarc.com/careers' },
            { label: 'Contact Us', href: 'https://easydmarc.com/contact-us' },
          ],
        },
        {
          title: 'Connect',
          items: [
            { label: 'LinkedIn', href: 'https://www.linkedin.com/company/easydmarc/' },
            { label: 'X (Twitter)', href: 'https://x.com/easydmarc' },
            { label: 'YouTube', href: 'https://youtube.com/channel/UCVqnutdqR6bpMLvAnb3Ycbw' },
            { label: 'Facebook', href: 'https://facebook.com/easydmarc' },
            { label: 'Reddit', href: 'https://reddit.com/r/easydmarc' },
            { label: 'GitHub', href: 'https://github.com/easydmarc/public-api-docs' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} EasyDMARC, Inc. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
