import Card from './Card'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="Projects"
            title="My Work"
            description="Featured projects will be showcased here."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Card className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl dark:bg-brand-600/20">
              🚀
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Projects coming soon
            </h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              New builds are on the way.
            </p>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}
