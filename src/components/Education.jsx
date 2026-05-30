import Card from './Card'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="section-padding section-muted">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading label="Education" title="Academic Background" />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Card hover className="mx-auto max-w-2xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {education.school}
                </h3>
                <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                  {education.degree}
                </p>
              </div>
              <span className="rounded-full bg-brand-100 px-4 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-600/20 dark:text-brand-300">
                {education.status}
              </span>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}
