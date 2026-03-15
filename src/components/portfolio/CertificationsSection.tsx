import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Award } from "lucide-react";

const certifications = [
  { title: "JAVA (Basic)", issuer: "HackerRank", date: "Mar 2026" },
  { title: "Data Structures & Algorithms", issuer: "IAMNEO", date: "DEC 2025" },
  { title: "Master Generative AI & Generative AI tools", issuer: "Infosys Springboard", date: "AUG 2025" },
  { title: "Cloud Computing", issuer: "NPTEL", date: "JAN 2025" },
];

const CertificationsSection = () => (
  <section id="certifications" className="section-padding bg-card/30">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Certifications" subtitle="// credentials" />
      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            className="card-gradient rounded-xl p-6 border border-glow flex items-start gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Award className="text-primary" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              <span className="font-mono text-xs text-primary">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
