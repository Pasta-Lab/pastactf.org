import type { DateConfig, FooterConfig, HeadConfig, HeaderConfig } from '$lib/types/general'

import { site } from '$lib/config/site'

const links = {
  dap: { icon: 'lucide:globe', link: 'https://daplab.cs.columbia.edu/', text: 'DAP Lab' },
  discord: { icon: 'simple-icons:discord', link: 'https://discord.gg/4RKWKymjTZ', text: 'Discord' },
  email: { icon: 'lucide:mail', link: 'mailto:jeffery.tian@cs.columbia.edu', text: 'jeffery.tian@cs.columbia.edu' },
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
  discord: links.discord.link,
  github: links.github.link,
  logo,
  nav: [{ link: '/rules', text: 'Rules' }, { link: '/terms', text: 'Terms' }, { link: '/privacy', text: 'Privacy' }, { link: '/sponsors', text: 'Sponsors' }],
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
    {
      heading: [{ text: 'Contact' }],
      rows: [
        { icon: links.email.icon, parts: [{ link: links.email.link, text: links.email.text }] },
        { icon: links.discord.icon, parts: [{ link: links.discord.link, text: links.discord.text }] },
      ],
    },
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
