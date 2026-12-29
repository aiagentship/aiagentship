import { getFreeSkill, FREE_SKILLS } from '@/lib/free-skills'

export function generateStaticParams() {
  return FREE_SKILLS.map((skill) => ({ slug: skill.slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const skill = getFreeSkill(slug)
  if (!skill) {
    return new Response('# Not found\n\nNo skill at this path. See /skills for all free skills.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    })
  }
  const header = `---\nname: ${skill.name}\ndescription: ${skill.description}\ncategory: ${skill.category}\npublisher: AI Agentship\nhomepage: https://www.aiagentship.com/skills\n---\n\n`
  return new Response(header + skill.body + '\n', {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}