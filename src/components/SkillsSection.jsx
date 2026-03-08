import { skillCategories } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import SkillCategoryCard from './SkillCategoryCard'
import TechStackIcons from './TechStackIcons'

function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        eyebrow="Capabilities"
        title="Skills"
        subtitle="Core technologies and architecture concepts used to ship production-grade full stack systems."
      />
      <Reveal>
        <TechStackIcons />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, index) => (
          <Reveal key={category.title} delay={index * 60}>
            <SkillCategoryCard category={category} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
