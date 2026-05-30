import { motion } from 'framer-motion'
import Card from './Card'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import { skillCategories } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="section-padding section-muted">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeading
            label="Skills"
            title="Technologies I Use"
            description="Tools and languages I work with across web and mobile development."
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, categoryIndex) => (
            <ScrollReveal key={category.title} delay={categoryIndex * 0.08}>
              <Card hover className="h-full">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: categoryIndex * 0.08 + skillIndex * 0.04,
                        duration: 0.3,
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="cursor-default rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:border-brand-500/50 dark:hover:bg-brand-600/10 dark:hover:text-brand-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
