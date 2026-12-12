import { defineConfig } from 'vitepress'
import { groups } from '../../scripts/packages.mjs'
import { productsFooter, productsNav } from '../../scripts/products.mjs'

export default defineConfig({
  title: 'Collections',
  description: 'Immutable typed collections for PHP 8.2+: element types checked at runtime and by PHPStan.',
  base: '/collections-docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/why' },
      { text: 'Recipes', link: '/guide/recipes' },
      { text: 'Reference', link: '/packages/collections' },
      { text: 'Packages', link: '/packages/' },
      productsNav('Collections'),
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Why typed collections', link: '/guide/why' },
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'Domain collections', link: '/guide/domain-collections' },
            { text: 'Lists, sets and maps', link: '/guide/lists-sets-maps' },
            { text: 'Static analysis', link: '/guide/static-analysis' },
            { text: 'JSON and frameworks', link: '/guide/json-and-frameworks' },
            { text: 'Performance', link: '/guide/performance' },
            { text: 'Recipes', link: '/guide/recipes' },
          ],
        },
      ],
      '/packages/': groups.map((group) => ({
        text: group.title,
        items: group.packages.map((pkg) => ({ text: pkg.name, link: `/packages/${pkg.slug}` })),
      })),
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/EugeneErg/Collections' }],
    editLink: {
      pattern: 'https://github.com/EugeneErg/collections-docs/edit/main/docs/:path',
    },
    footer: { message: `MIT licensed · Also: ${productsFooter('Collections')}` },
  },
})
