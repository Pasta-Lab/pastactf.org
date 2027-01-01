import type { SiteConfig } from '$lib/types/site'

export const site: SiteConfig = {
  author: {
    name: 'PastaCTF',
  },
  description: 'PastaCTF 2027, March 5–7, 2027.',
  domain: import.meta.env.URARA_SITE_DOMAIN ?? 'pastactf.org',
  lang: 'en-US',
  protocol: import.meta.env.URARA_SITE_PROTOCOL ?? import.meta.env.DEV ? 'http://' : 'https://',
  subtitle: '_P_rogramming languages, _A_I, _S_ecurity, _T_rust, and _A_ssurance',
  title: 'PastaCTF',
}
