import Card from './Card'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import { aboutContent } from '../data/portfolioData'

const sections = [
  { key: 'bio', label: null },
  { key: 'goals', label: 'Goals' },
  { key: 'learning', label: 'Currently Learning' },
  { key: 'personality', label: 'Personality & Passion' },
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="About Me"
            title="Who I Am"
            description="A focused builder who loves turning problems into working software."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Card className="mx-auto max-w-4xl">
            <div className="space-y-8">
              {sections.map((section, index) => (
                <div
                  key={section.key}
                  className={index > 0 ? 'border-t border-slate-100 pt-8 dark:border-slate-800' : ''}
                >
                  {section.label && (
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                      {section.label}
                    </h3>
                  )}
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {aboutContent[section.key]}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}
