import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "SUMMER TRAINING Fundamental of Data Structure: Build Projects",
    company: "Lovely professional University (LPU)",
    period: "Apr 2025 – Jul 2025",
    points: [
      "Gained strong understanding of core data structures including Arrays, Linked Lists, Stacks, Queues, Trees, and Searching & Sorting algorithms.",
      "Built and optimized a Student Record Management System project using Java GUI (Swing & AWT) for managing and organizing student data efficiently.",
      "Improved execution efficiency and memory utilization by avoiding STL vectors and applying optimized data handling, demonstrating strong problem-solving and logical reasoning skills.",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding bg-card/30">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Internship & Experience" subtitle="// work history" />
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.role}
            className="card-gradient rounded-xl p-6 border border-glow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                <Briefcase className="text-primary" size={20} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                  <span className="font-mono text-xs text-primary">{exp.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{exp.company}</p>
                <ul className="space-y-2">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1.5 shrink-0">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
