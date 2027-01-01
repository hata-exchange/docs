// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {themes: prismThemes} = require('prism-react-renderer');
const lightCodeTheme = prismThemes.github;
const darkCodeTheme = prismThemes.dracula;

// MDX 3 no longer routes hand-written <a> tags through Docusaurus' Link, so
// external ones lost target="_blank". Restore what Docusaurus 2 rendered.
function externalLinksInNewTab() {
  const visit = (node) => {
    if (
      (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') &&
      node.name === 'a'
    ) {
      const attrs = node.attributes || [];
      const href = attrs.find((a) => a.name === 'href');
      const hasTarget = attrs.some((a) => a.name === 'target');
      if (href && typeof href.value === 'string' && /^https?:\/\//.test(href.value) && !hasTarget) {
        attrs.push(
          {type: 'mdxJsxAttribute', name: 'target', value: '_blank'},
          {type: 'mdxJsxAttribute', name: 'rel', value: 'noopener noreferrer'},
        );
      }
    }
    (node.children || []).forEach(visit);
  };
  return visit;
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Hata API Documentation',
  tagline: '',
  url: 'https://hata-exchange.github.io',
  baseUrl: '/docs/',
  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},
  favicon: 'img/hata_icon.png',

  themes: ['docusaurus-theme-openapi-docs'],

  // Plain <meta> for Algolia domain verification (same output as top-level
  // headTags in Docusaurus 3; themeConfig.metadata adds data-rh and fails).
  plugins: [
    () => ({
      name: 'algolia-site-verification',
      injectHtmlTags: () => ({
        headTags: [
          {
            tagName: 'meta',
            attributes: {
              name: 'algolia-site-verification',
              content: 'A9AB12977E14F77D',
            },
          },
        ],
      }),
    }),
  ],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'hata-exchange', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.
  trailingSlash: false,

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ms', 'zh'],
    localeConfigs: {
      en: { label: 'English' },
      ms: { label: 'Bahasa Melayu' },
      zh: { label: '简体中文' },
    },
  },
//   plugins: [
//     [
//       "docusaurus-plugin-openapi-docs",
//       {
//         id: "openapi",
//         docsPluginId: "classic",
//         config: {
//           v5_market: {
//             specPath: "yml-folder/v5/market.yaml",
//             outputDir: "docs/api-explorer/v5/market",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_trade: {
//             specPath: "yml-folder/v5/trade.yaml",
//             outputDir: "docs/api-explorer/v5/trade",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_account: {
//             specPath: "yml-folder/v5/account.yaml",
//             outputDir: "docs/api-explorer/v5/account",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_position: {
//             specPath: "yml-folder/v5/position.yaml",
//             outputDir: "docs/api-explorer/v5/position",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_asset: {
//             specPath: "yml-folder/v5/asset.yaml",
//             outputDir: "docs/api-explorer/v5/asset",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_user: {
//             specPath: "yml-folder/v5/user.yaml",
//             outputDir: "docs/api-explorer/v5/user",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_spot_margin_uta: {
//             specPath: "yml-folder/v5/spot-margin-uta.yaml",
//             outputDir: "docs/api-explorer/v5/spot-margin-uta",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_spot_margin_normal: {
//             specPath: "yml-folder/v5/spot-margin-normal.yaml",
//             outputDir: "docs/api-explorer/v5/spot-margin-normal",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//         }
//       }
//     ],
//   ],
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          rehypePlugins: [externalLinksInNewTab],
          // Two platforms (my / global): the leading */ makes each pattern match both trees.
          exclude: [
            '*/v5/sbe/**',
            '*/v5/system-status.mdx',
            '*/v5/websocket/system/system-status.mdx',
            '*/v5/lt/**',
            '*/v5/rfq/**',
            '*/v5/new-crypto-loan/fixed/**',
            '*/v5/broker/**',
            '*/v5/finance/earn/byusdt/**',
            '*/v5/finance/advanced-earn/smart-lvg/**',
            '*/v5/finance/advanced-earn/websocket/smart-lvg-offer.mdx',
            '*/v5/finance/rwa/**',
            '*/v5/finance/pwm/**',
            '*/v5/finance/spot-x/launchpool/**',
            '*/v5/alpha/**',
            'my/v5/market/index-components.mdx',
            'my/v5/order/spot-borrow-quota.mdx',
            'my/v5/account/borrow.mdx',
            'my/v5/account/no-convert-repay.mdx',
            'my/v5/account/repay.mdx',
            'my/v5/account/collateral-info.mdx',
            'my/v5/account/set-collateral.mdx',
            'my/v5/account/set-margin-mode.mdx',
            'my/v5/account/set-spot-hedge.mdx',
            'my/v5/account/borrow-history.mdx',
            'my/v5/account/batch-set-collateral.mdx',
            'my/v5/account/coin-greeks.mdx',
            'my/v5/account/repay-liability.mdx',
            'my/v5/account/pay-info.mdx',
            'my/v5/finance/earn/easy-onchain/coupons.mdx',
            'global/v5/account/borrow.mdx',
            'global/v5/account/no-convert-repay.mdx',
            'global/v5/account/repay.mdx',
            'global/v5/new-crypto-loan/**',
            'global/v5/crypto-loan/**',
            'global/v5/finance/advanced-earn/**',
            'global/v5/spot-margin-uta/currency-data.mdx',
            'global/v5/spot-margin-uta/fixedborrow-order-quote.mdx',
            'global/v5/spot-margin-uta/fixedborrow.mdx',
            'global/v5/spot-margin-uta/fixedborrow-renew.mdx',
            'global/v5/spot-margin-uta/fixedborrow-order-info.mdx',
            'global/v5/spot-margin-uta/fixedborrow-contract-info.mdx',
            'global/v5/spot-margin-uta/fixed-available-inventory.mdx',
            'global/v5/spot-margin-uta/flexible-available-inventory.mdx',
          ],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          docItemComponent: "@theme/ApiItem" // Derived from docusaurus-theme-openapi
        },
        blog: false,
        theme: {
          customCss: [
            './src/css/hata.css',
            './src/css/custom.css',
          ],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      algolia: {
        appId: 'T441D2N3XZ',
        // Public search-only key.
        apiKey: 'dc8256892bed9208a471eb54b545b376',
        indexName: 'hata-docs',
        contextualSearch: true,
        searchPagePath: 'search',
      },
      colorMode: {
        defaultMode: 'dark',
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 5,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: '',
        logo: {
          alt: 'Hata Logo',
          src: 'img/hata_logo_blue.svg',
          srcDark: 'img/hata_logo.svg',
        },
        items: [
          {
            type: 'doc',
            docId: 'my/v5/guide',
            position: 'left',
            label: 'Hata Malaysia',
          },
          {
            type: 'doc',
            docId: 'global/v5/guide',
            position: 'left',
            label: 'Hata Global',
          },
          {
            type: 'dropdown',
            position: 'right',
            label: 'Extras',
            items: [
              {
                type: 'doc',
                docId: 'my/changelog/v5',
                label: 'Changelog (Malaysia)',
              },
              {
                type: 'doc',
                docId: 'global/changelog/v5',
                label: 'Changelog (Global)',
              },
              {
                to: '/my/faq',
                label: 'FAQ (Malaysia)',
              },
              {
                to: '/global/faq',
                label: 'FAQ (Global)',
              },
              {
                type: 'doc',
                docId: 'my/v5/copytrade',
                label: 'Copy Trading (Malaysia)',
              },
              {
                type: 'doc',
                docId: 'global/v5/copytrade',
                label: 'Copy Trading (Global)',
              },
            ]
          },
          {
            type: 'localeDropdown',
            position: 'right',
            dropdownItemsBefore: [],
            dropdownItemsAfter: [],
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Hata',
            items: [
              {
                label: 'Website',
                href: 'https://hata.io',
              },
              {
                label: 'Help Centre',
                href: 'https://support.hata.io',
              },
              {
                label: 'News & Announcements',
                href: 'https://hata.io/en/gb/announcements',
              },
            ],
          },
        ],
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ["ruby", "csharp", "php", "http", "json", "n4js", "java"],
      },
    }),
};

module.exports = config;
