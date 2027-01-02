<script lang='ts'>
  import Head from '$lib/components/head.svelte'
</script>

<Head page={{ path: '/sponsors', title: 'Sponsors' }} />

<div class='mx-auto flex w-full max-w-screen-md flex-col gap-10 px-4 py-8'>
  <div><h1 class='text-3xl font-bold'>Sponsors</h1><p class='text-base-content/80'>PastaCTF 2027 is made possible by the support of our sponsors.</p></div>
  <section class='flex flex-col gap-3'>
    <a class='w-fit' href='https://www.engineering.columbia.edu/' rel='noopener noreferrer' target='_blank'><img alt='Columbia Engineering' class='h-14 w-auto dark:hidden' src='/assets/sponsors/columbia-engineering-black.webp' /><img alt='Columbia Engineering' class='hidden h-14 w-auto dark:block' src='/assets/sponsors/columbia-engineering-white.webp' /></a>
    <h2 class='text-xl font-bold'>Columbia Engineering</h2>
    <p>The Fu Foundation School of Engineering and Applied Science at Columbia University is "engineering for humanity." Its mission is to expand knowledge and advance technology through research, while educating students to become leaders and innovators informed by an engineering foundation; enriched with the resources of a global university in the City of New York, the school pushes disciplinary frontiers to address the grand challenges of our time.</p>
    <p><a href='https://www.engineering.columbia.edu/' rel='noopener noreferrer' target='_blank'>engineering.columbia.edu</a></p>
  </section>
  <section class='flex flex-col gap-3'>
    <a class='w-fit' href='https://www.trailofbits.com/' rel='noopener noreferrer' target='_blank'><img alt='Trail of Bits' class='h-10 w-auto dark:hidden' src='/assets/sponsors/trailofbits-black.svg' /><img alt='Trail of Bits' class='hidden h-10 w-auto dark:block' src='/assets/sponsors/trailofbits-white.svg' /></a>
    <h2 class='text-xl font-bold'>Trail of Bits</h2>
    <p>Solving difficult security problems. Trail of Bits runs original research, builds the tools that research produces, and shares what it finds, across application security, cryptography, blockchain, AI/ML, low-level systems, and software supply chain. We fix software, not just bugs.</p>
    <p><a href='https://www.trailofbits.com/' rel='noopener noreferrer' target='_blank'>trailofbits.com</a></p>
  </section>
  <section class='flex flex-col gap-3'>
    <a class='w-fit' href='https://cucyber.cs.columbia.edu/' rel='noopener noreferrer' target='_blank'><img alt='CuCyber' class='h-14 w-14' src='/assets/sponsors/cucyber.webp' /></a>
    <h2 class='text-xl font-bold'>CuCyber</h2>
    <p>CuCyber is Columbia University's student-led computer security organization; an inclusive community for students, faculty, and affiliates to explore computer security practice and research.</p>
    <p><a href='https://cucyber.cs.columbia.edu/' rel='noopener noreferrer' target='_blank'>cucyber.cs.columbia.edu</a></p>
  </section>
</div>
