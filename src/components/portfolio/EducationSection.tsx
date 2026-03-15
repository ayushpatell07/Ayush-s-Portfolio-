import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { GraduationCap, MapPin } from "lucide-react";

const education = [
  { degree: "B.Tech in Computer Science & Engineering", institution: "Lovely Professional University", location: "Punjab, India", period: "2023 – 2027", description: "Relevant coursework: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Web Development." },
  { degree: "Higher Secondary (XII)", institution: "ST. John’s Hr. Sec. School", location: "Madhya Pradesh, India", period: "2021 - 2022", description: "Science stream with Mathematics. Scored 74%." },
  { degree: "Secondary (X)", institution: "ST. John’s Hr. Sec. School", location: "Madhya Pradesh, India", period: "2019 - 2020", description: "Science stream with Mathematics. Scored 85%." },
];

const EducationSection = () => (
  <section id="education" className="section-padding">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Education" subtitle="// academic journey" />
      <div className="relative">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              className="relative pl-12 md:pl-16"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <div className="absolute left-2 md:left-4 top-1 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                <GraduationCap size={10} className="text-primary" />
              </div>
              <div className="card-gradient rounded-xl p-6 border border-glow">
                <span className="font-mono text-xs text-primary">{edu.period}</span>
                <h3 className="text-lg font-semibold text-foreground mt-1">{edu.degree}</h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-1">
                  <p className="text-sm font-medium text-muted-foreground">{edu.institution}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground/80">
                    <MapPin size={14} />
                    <span>{edu.location}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default EducationSection;
