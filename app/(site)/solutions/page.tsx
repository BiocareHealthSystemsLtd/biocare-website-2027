import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { SolutionCard } from '@/components/SolutionCard'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getSolutions } from '@/lib/content/queries'
import { scenes } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Clinic, laboratory and theatre equipment packages in Kenya | Biocare',
  description:
    'Equipment packages from Biocare for clinics, laboratories, maternity wards and theatres in Kenya, delivered and installed in one order.',
  path: '/solutions',
})

const groups = [
  { type: 'package', label: 'Ready-made packages' },
  { type: 'department', label: 'By department' },
  { type: 'facility', label: 'By type of facility' },
] as const

export default async function SolutionsPage() {
  const solutions = await getSolutions()
  return (
    <>
      <PageBanner
        trail={[{ label: 'Solutions', href: '/solutions' }]}
        title="Equip a whole department"
        intro="Start from a package, then tell us what to add, remove or change. You get one quote for everything."
        photo={scenes.ward}
      />
      <Container className="pb-8 md:pb-12">
        <div className="flex flex-col gap-12">
          {groups.map(({ type, label }) => {
            const items = solutions.filter((solution) => solution.type === type)
            if (!items.length) return null
            return (
              <section key={type}>
                <h2 className="mb-4 text-h2 font-semibold">{label}</h2>
                <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                  {items.map((solution) => (
                    <li key={solution.id}>
                      <SolutionCard solution={solution} />
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
          <section className="flex flex-col items-start gap-4">
            <h2 className="text-h2 font-semibold">Setting up something different?</h2>
            <p className="max-w-[65ch]">
              Tell us the type of facility, the departments and roughly how many patients you expect.
              We will put a list together with you.
            </p>
            <WhatsAppButton message="Hello Biocare, I am setting up a facility and need help with an equipment list. " />
          </section>
        </div>
      </Container>
    </>
  )
}
