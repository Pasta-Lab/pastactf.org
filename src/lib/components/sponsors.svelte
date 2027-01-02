<script lang='ts'>
  const SPONSORS = [
    { dark: '/assets/sponsors/columbia-engineering-white.webp', h: 'h-10', light: '/assets/sponsors/columbia-engineering-black.webp', link: 'https://www.engineering.columbia.edu/', name: 'Columbia Engineering' },
    { dark: '/assets/sponsors/trailofbits-white.svg', light: '/assets/sponsors/trailofbits-black.svg', link: 'https://www.trailofbits.com/', name: 'Trail of Bits' },
    { icon: '/assets/sponsors/cucyber.webp', link: 'https://cucyber.cs.columbia.edu/', name: 'CuCyber' },
  ]
  const row = Array(4).fill(SPONSORS).flat()
</script>

<div class='flex flex-col items-center gap-3'>
  <p class='text-sm uppercase tracking-widest text-base-content/60'>Sponsors</p>
  <div class='marquee w-full max-w-screen-md overflow-hidden'>
    <div class='track flex w-max'>
      {#each [0, 1] as copy}
        <ul aria-hidden={copy === 1} class='flex shrink-0 items-center'>
          {#each row as { dark, h = 'h-12', icon, light, link, name }}
            <li class='px-8'>
              <a class='flex h-14 items-center whitespace-nowrap text-2xl font-bold !text-base-content hover:!no-underline hover:opacity-80 sm:text-3xl' href={link} rel='noopener noreferrer' tabindex={copy === 1 ? -1 : undefined} target='_blank'>
                {#if light && dark}<img alt={name} class='on-light {h} w-auto' src={light} /><img alt={name} class='on-dark {h} w-auto' src={dark} />{:else}{#if icon}<img alt='' class='mr-3 h-12 w-12' src={icon} />{/if}{name}{/if}
              </a>
            </li>
          {/each}
        </ul>
      {/each}
    </div>
  </div>
</div>

<style>
  .marquee { mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent) }
  .track { animation: scroll 40s linear infinite }
  .marquee:hover .track { animation-play-state: paused }
  @keyframes scroll { to { transform: translateX(-50%) } }
  @media (prefers-reduced-motion: reduce) { .track { animation: none } }
  .on-dark { display: none }
  @media (prefers-color-scheme: dark) { :global(html:not([data-theme='light'])) .on-dark { display: block } :global(html:not([data-theme='light'])) .on-light { display: none } }
  :global(html[data-theme='dark']) .on-dark { display: block }
  :global(html[data-theme='dark']) .on-light { display: none }
</style>
