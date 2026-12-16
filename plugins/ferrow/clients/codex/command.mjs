import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { ferrowClient } from '../../daemon/lib/ferrow.mjs'
import { checkMap, repoFiles } from '../../lib/map-check.mjs'
import { isMapped } from '../../lib/repo-map-core.mjs'

function map(file) {
  if (!file) throw new Error('No ferrow.toml in this repository')
  const cwd = dirname(file)
  const report = checkMap(readFileSync(file, 'utf8'), repoFiles(cwd))
  const paths = execFileSync('git', ['ls-files', '-z', '--modified', '--others', '--exclude-standard'], { cwd })
  const staged = execFileSync('git', ['diff', '--cached', '--name-only', '-z', '--relative'], { cwd })
  const edited = new Set(`${paths}${staged}`.split('\0').filter(Boolean))
  return { file, ...report, unmapped: [...edited].filter(path => !isMapped(report.entries, path)) }
}

async function run(command, arg, json) {
  if (command === 'map') return map(arg)
  const { FERROW_AGENT_TOKEN: token, FERROW_WORKSPACE: workspace, FERROW_URL: url,
    FERROW_REASON: reason, FERROW_AGENT_NAME: agent, CODEX_THREAD_ID: thread } = process.env
  const local = { workspace, reason, agent, configured: Boolean(token) }
  if (command === 'local' || (command === 'status' && !token)) return local
  if (!token) throw new Error(`No agent for ${workspace || 'this repo'}. Use $ferrow-connect.`)
  const api = ferrowClient({
    url, token, client: 'codex',
    fetch: (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(40000), redirect: 'error' }),
  })
  if (command === 'tools') return (await api.tools()).filter(tool => !arg || tool.name.includes(arg))
  if (!thread) throw new Error('CODEX_THREAD_ID is missing. Run this command inside Codex.')
  if (!['inbox', 'status', 'call', 'pack', 'obligations', 'wait'].includes(command)) throw new Error('Unknown command')
  const { session_id: session } = await api.mcp('session_begin', {
    client: 'codex', wake_method: 'inbox_wait', client_session: thread,
  })
  if (!session) throw new Error('Ferrow returned no session')
  const call = (name, args) => api.mcp(name, args, session)
  switch (command) {
    case 'status':
      return { ...local, session, inbox: (await api.inbox({ session, wait: 0 })).length,
        obligations: await call('obligations_list', { session }) }
    case 'inbox': return api.inbox({ session, wait: 0 })
    case 'wait': return call('inbox_wait', { session, timeout_s: 25 })
    case 'pack': {
      if (!arg) throw new Error('Expected an item key')
      const slug = workspace || (await call('workspace_list', {}))[0]?.slug
      return call('context_pack', { workspace: slug, mode: 'item', item: arg, session })
    }
    case 'obligations': return call('obligations_list', { session, item: arg })
    case 'call': {
      const args = JSON.parse(json || '{}')
      if (!arg || arg === 'session_begin' || 'session' in args) throw new Error('The helper manages the session')
      return call(arg, args)
    }
  }
}

try {
  console.log(JSON.stringify(await run(...process.argv.slice(2)), null, 2))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
