<script lang='ts'>
  import { FRAMES } from '$lib/ascii/frames.js'
  import { onMount } from 'svelte'
  let html = FRAMES[0]
  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    const id = setInterval(() => html = FRAMES[i = (i + 1) % FRAMES.length], 1000 / 15)
    return () => clearInterval(id)
  })
</script>

<div class='flex justify-center'>
  <pre aria-hidden='true' class='select-none font-mono text-[7px] leading-[1.2] sm:text-[10px] md:text-[13px]'>{@html html}</pre>
</div>
