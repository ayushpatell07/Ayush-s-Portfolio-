import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Download } from "lucide-react";

const ResumeSection = () => (
  <section id="resume" className="section-padding bg-card/30">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Resume" subtitle="// curriculum vitae" />
      <motion.div
        className="card-gradient rounded-xl p-8 border border-glow text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-muted-foreground mb-6">
          Download my resume to get a comprehensive overview of my education, skills, and experience.
        </p>
        <a
          href="https://drive.google.com/file/d/1l5EH39L5JWSjVMOY6M73wLtjH6Pa75q6/view?usp=drive_link/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          <Download size={18} /> Download Resume
        </a>
      </motion.div>
    </div>
  </section>
);

export default ResumeSection;
