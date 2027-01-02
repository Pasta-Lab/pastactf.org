<script lang='ts'>
  import { dev } from '$app/environment'
  import { goto } from '$app/navigation'
  import { onMount, tick } from 'svelte'

  const PAGES: Record<string, string> = { home: '/', privacy: '/privacy', rules: '/rules', sponsors: '/sponsors', terms: '/terms' }
  const [REV, HASH] = (import.meta.env.URARA_SITE_REVISION ?? '').split(':')
  let open = false
  let input = ''
  let lines: string[] = ['PastaCTF console. Type "help" for a list of commands.']
  let history: string[] = []
  let at = 0
  let field: HTMLInputElement
  let log: HTMLDivElement

  const run = (raw: string) => {
    const [cmd = '', ...args] = raw.trim().split(/\s+/)
    const arg = args.join(' ')
    if (cmd === '') return []
    if (cmd === 'help') return ['help, whoami, ls, cat <file>, pwd, echo <text>, date, clear, exit, quit']
    if (cmd === 'whoami') return ['guest']
    if (cmd === 'pwd') return ['/home/guest']
    if (cmd === 'echo') return [arg]
    if (cmd === 'date') return [new Date().toString()]
    if (cmd === 'ls') return [(args.some(a => a.startsWith('-') && a.includes('a')) ? ['.', '..'] : []).concat(Object.keys(PAGES)).join('  ')]
    if (cmd === 'sudo') return ['guest is not in the sudoers file. This incident will be reported.']
    if (cmd === 'exit') { open = false; return [] }
    if (cmd === 'quit') { open = false; window.close(); return [] }
    if (cmd === 'cat') {
      if (!arg) return ['cat: missing file operand']
      if (REV && arg === REV) return [HASH]
      if (PAGES[arg]) { open = false; goto(PAGES[arg]); return [] }
      return [`cat: ${arg}: No such file or directory`]
    }
    return [`${cmd}: command not found`]
  }

  const submit = async () => {
    if (input.trim() === 'clear') lines = []
    else lines = [...lines, `guest@pastactf:~$ ${input}`, ...run(input)]
    if (input.trim()) history = [...history, input]
    at = history.length
    input = ''
    await tick()
    log?.scrollTo(0, log.scrollHeight)
  }

  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowUp' && at > 0) { e.preventDefault(); input = history[--at] }
    else if (e.key === 'ArrowDown' && at < history.length) { e.preventDefault(); input = history[++at] ?? '' }
  }

  onMount(() => {
    if (!dev && !['pastactf.org', 'www.pastactf.org'].includes(location.hostname)) return
    const toggle = async (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (e.key === 'Escape' && open) { open = false; return }
      if (e.key !== '`' || (target !== field && target.closest('input, textarea, [contenteditable]'))) return
      e.preventDefault()
      open = !open
      await tick()
      if (open) field?.focus()
    }
    window.addEventListener('keydown', toggle)
    return () => window.removeEventListener('keydown', toggle)
  })
</script>

{#if open}
  <div class='fixed inset-x-0 top-0 z-50 flex h-1/2 flex-col border-b-2 border-base-content/20 bg-base-300/95 font-mono text-sm text-base-content shadow-lg'>
    <div bind:this={log} class='grow overflow-y-auto whitespace-pre-wrap break-all p-4'>{lines.join('\n')}</div>
    <form class='flex gap-2 border-t border-base-content/20 px-4 py-2' on:submit|preventDefault={submit}>
      <span class='text-base-content/70'>guest@pastactf:~$</span>
      <input aria-label='Console' autocomplete='off' bind:this={field} bind:value={input} class='grow bg-transparent outline-none' on:keydown={keys} spellcheck='false' />
    </form>
  </div>
{/if}
