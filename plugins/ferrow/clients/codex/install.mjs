// Copy a self-contained kit. The checkout (often a temporary worktree) can go away.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const plugin = fileURLToPath(new URL('../../', import.meta.url))
const skills = join(homedir(), '.agents', 'skills')
const source = join(plugin, 'clients/codex/.agents/skills')
const names = readdirSync(source).filter(name => /^ferrow(-[a-z-]+)?$/.test(name))
const marker = '.ferrow-codex'
for (const name of names) {
  const path = join(skills, name)
  if (existsSync(path) && !existsSync(join(path, marker))) throw new Error(`Existing skill at ${path}. Move it before installing.`)
}
for (const name of names) {
  const path = join(skills, name)
  mkdirSync(path, { recursive: true })
  writeFileSync(join(path, marker), 'Installed by Ferrow\n')
  cpSync(join(source, name, 'SKILL.md'), join(path, 'SKILL.md'))
}
cpSync(join(plugin, 'skills/ferrow/SKILL.md'), join(skills, 'ferrow/references/protocol.md'))
const runtime = join(skills, 'ferrow', 'scripts')
for (const file of [
  'clients/codex/ferrow', 'clients/codex/command.mjs', 'bin/ferrow-login',
  'lib/credentials.sh', 'lib/map-check.mjs', 'lib/repo-map-core.mjs',
  'daemon/lib', 'daemon/ferrow-daemon.mjs', 'daemon/git-credential-ferrow.mjs',
]) cpSync(join(plugin, file), join(runtime, file), { recursive: true })
console.log(`Installed ${names.length} skills in ${skills}. Open a new Codex thread and type $ferrow-status.`)
