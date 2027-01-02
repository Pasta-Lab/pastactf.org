import type { DateConfig, FooterConfig, HeadConfig, HeaderConfig } from '$lib/types/general'

import { site } from '$lib/config/site'

const links = {
  dap: { icon: 'lucide:globe', link: 'https://daplab.cs.columbia.edu/', text: 'DAP Lab' },
  github: { icon: 'lucide:github', link: 'https://github.com/Pasta-Lab', text: 'Pasta-Lab' },
  lab: { icon: 'lucide:globe', link: 'https://pasta-lab.github.io', text: 'Pasta Lab' },
  tupl: { icon: 'lucide:globe', link: 'https://tupl.cs.tufts.edu/', text: 'TuPL' },
}

const logo = {
  height: 26,
  src: '/assets/brand/mark-128.webp',
  width: 21,
}

export const head: HeadConfig = {}

export const header: HeaderConfig = {
  github: links.github.link,
  logo,
  nav: [{ link: '/rules', text: 'Rules' }, { link: '/terms', text: 'Terms' }, { link: '/privacy', text: 'Privacy' }],
}

export const footer: FooterConfig = {
  columns: [
    {
      heading: [{ text: 'Built with' }, { icon: 'lucide:heart' }, { text: 'and' }],
      rows: [
        {
          parts: [
            { link: 'https://svelte.dev', text: 'Svelte' },
            { text: ', ' },
            { link: 'https://tailwindcss.com', text: 'Tailwind CSS' },
            { text: ', and ' },
            { link: 'https://daisyui.com', text: 'daisyUI' },
          ],
        },
      ],
    },
    {
      heading: [{ text: 'Links' }],
      rows: [
        { icon: links.lab.icon, parts: [{ link: links.lab.link, text: links.lab.text }] },
        { icon: links.dap.icon, parts: [{ link: links.dap.link, text: links.dap.text }] },
        { icon: links.tupl.icon, parts: [{ link: links.tupl.link, text: links.tupl.text }] },
      ],
    },
  ],
  credit: [
    { text: 'Inspired by the ' },
    { link: 'https://hexhive.epfl.ch', text: 'hexhive' },
    { text: ' and ' },
    { link: 'https://plum-umd.github.io', text: 'plum' },
    { text: ' sites' },
  ],
  note: 'Columbia University, Tufts University, and UCLA',
  slogan: site.subtitle,
}

export const date: DateConfig = {
  locales: 'en-US',
  options: {
    day: 'numeric',
    month: 'short',
    weekday: 'long',
    year: 'numeric',
  },
}
