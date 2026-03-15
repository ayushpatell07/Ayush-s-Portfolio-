import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  { category: "Languages", skills: ["C", "C++", "Python", "Java", "JavaScript"] },
  { category: "Frontend", skills: ["React", "HTML5", "CSS3", "Tailwind CSS"] },
  { category: "Backend", skills: ["Node.js", "Express.js", "REST APIs"] },
  { category: "Databases", skills: ["MySQL", "MongoDB", "PostgreSQL"] },
  { category: "Tools & Platforms", skills: ["Git", "GitHub", "VS Code", "Linux", "Docker"] },
  { category: "CS Fundamentals", skills: ["DSA", "OOP", "DBMS", "CN"] },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding bg-card/30">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Skills" subtitle="// tech stack" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.category}
            className="card-gradient rounded-xl p-6 border border-glow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <h3 className="font-mono text-sm text-primary mb-4">{cat.category}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-mono rounded-full bg-secondary text-secondary-foreground border border-border"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
