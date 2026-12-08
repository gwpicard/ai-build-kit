import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://gwpicard.github.io',
  base: '/ai-build-kit',
  redirects: { '/concepts/': '/ai-build-kit/records/' },
  integrations: [starlight({
    title: 'AI Build Kit',
    logo: { dark: './src/assets/mark-line-dark.svg', light: './src/assets/mark-line-light.svg', alt: '' },
    description: 'Build and maintain the tools your team needs with a coding agent, without writing any code.',
    components: {
      PageSidebar: './src/components/PageSidebar.astro',
      PageTitle: './src/components/PageTitle.astro',
      MobileTableOfContents: './src/components/MobileTableOfContents.astro',
      Footer: './src/components/Footer.astro',
    },
    customCss: ['@fontsource-variable/host-grotesk/wght.css', './src/styles/palette.css', './src/styles/site.css'],
    expressiveCode: {
      themes: ['gruvbox-dark-medium', 'gruvbox-light-soft'],
      styleOverrides: { borderColor: '#3B3934' },
    },
    head: [
      { tag: 'meta', attrs: { property: 'og:image', content: 'https://gwpicard.github.io/ai-build-kit/og.png' } },
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://gwpicard.github.io/ai-build-kit/og.png' } },
      { tag: 'link', attrs: { rel: 'icon', href: '/ai-build-kit/favicon.ico', sizes: '32x32' } },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/ai-build-kit/apple-touch-icon.png' } },
    ],
    sidebar: [
      { label: 'Get started', items: ['index', 'install', 'new-tool', 'existing-tool'] },
      { label: 'Design and workflow', items: ['design', { slug: 'how-it-works', label: 'Workflow' }, 'working-together', 'records', 'host-kit', { slug: 'recipes', label: 'Hosting and existing projects' }, 'live-data', 'maintaining-your-tool', 'what-it-checks', 'how-it-differs'] },
      { label: 'Reference', items: ['agents', 'sources', 'releases'] },
    ],
    social: [{
      icon: 'github',
      label: 'GitHub',
      href: 'https://github.com/gwpicard/ai-build-kit',
    }],
  })],
});
