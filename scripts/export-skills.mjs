// Writes each free skill as skills/<slug>/SKILL.md so skills.sh and other
// skill directories can install them from this repository.
import { mkdirSync, writeFileSync } from 'fs'
import { FREE_SKILLS } from '../lib/free-skills.ts'

for (const skill of FREE_SKILLS) {
  const dir = `skills/${skill.slug}`
  mkdirSync(dir, { recursive: true })
  const frontmatter = [
    '---',
    `name: ${skill.name}`,
    `description: ${skill.description}`,
    `category: ${skill.category}`,
    'publisher: AI Agentship',
    'homepage: https://www.aiagentship.com/skills',
    '---',
    '',
  ].join('\n')
  writeFileSync(`${dir}/SKILL.md`, frontmatter + skill.body + '\n')
  console.log('wrote', `${dir}/SKILL.md`)
}
