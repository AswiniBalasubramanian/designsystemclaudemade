import { PageHeader } from '@/components/layout/PageHeader'
import { Section } from '@/components/showcase/Section'
import { ComponentDemo } from '@/components/showcase/ComponentDemo'
import { DiffViewer } from '@/components/ui/ai/DiffViewer'

const PARA_ORIGINAL = `The design system provides a foundation for building consistent user interfaces. It includes colors, typography, spacing, and reusable components. Teams can use these building blocks to create cohesive products quickly.`

const PARA_REVISED = `The design system provides a robust foundation for building consistent, accessible user interfaces. It includes carefully crafted colors, typography scales, spacing rules, and battle-tested reusable components. Product teams can leverage these building blocks to create cohesive, delightful products quickly and confidently.`

const CODE_ORIGINAL = `function fetchUser(id) {
  const response = fetch('/api/user/' + id)
  return response.json()
}`

const CODE_REVISED = `async function fetchUser(id: string): Promise<User> {
  const response = await fetch('/api/users/' + id)
  if (!response.ok) throw new Error('User not found')
  return response.json()
}`

const EMAIL_ORIGINAL = `Hi,
I wanted to reach out about the project. We need to finish this soon. Let me know what you think.
Thanks`

const EMAIL_REVISED = `Hi Sarah,
I hope you're doing well. I wanted to follow up on the Q4 design project — we're targeting a December 15th deadline. Could you share your availability for a brief sync this week?
Looking forward to hearing from you.
Best regards`

export default function DiffShowcase() {
  return (
    <div className="space-y-12">
      <PageHeader
        title="Diff Viewer"
        description="Show AI-suggested edits as a visual diff between original and revised text. Toggle between inline and split views."
      />

      <Section title="Paragraph Edit" description="AI-improved marketing copy with inline diff.">
        <ComponentDemo centered={false} noPad>
          <DiffViewer original={PARA_ORIGINAL} revised={PARA_REVISED} title="Marketing copy" mode="inline" />
        </ComponentDemo>
      </Section>

      <Section title="Code Review" description="Bug fix applied to a JavaScript function.">
        <ComponentDemo centered={false} noPad>
          <DiffViewer original={CODE_ORIGINAL} revised={CODE_REVISED} title="fetchUser() — TypeScript migration" mode="split" />
        </ComponentDemo>
      </Section>

      <Section title="Email Rewrite" description="Tone and structure improvements to a professional email.">
        <ComponentDemo centered={false} noPad>
          <DiffViewer original={EMAIL_ORIGINAL} revised={EMAIL_REVISED} title="Email rewrite" mode="inline" />
        </ComponentDemo>
      </Section>
    </div>
  )
}
