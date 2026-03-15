import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Phishing URL Detection System",
    date: "Nov 2025",
    description: "Designed a phishing URL detection system to identify malicious websites using feature-based analysis. Built a responsive web interface for real-time URL scanning and risk assessment.",
    tech: ["Python", "Machine Learning", "Flask", "Pandas", "JavaScript", "HTML/CSS"],
    github: "https://github.com/ayushpatell07/Phishing-URL-Detection-Website",
    live: null
  },
  {
    title: "My Area – Food Ordering & Delivery",
    date: "Oct 2025",
    description: "Architected a responsive food delivery web application. Implemented dynamic menu listing, cart functionality, and real-time UI updates. Integrated Firebase hosting for a fast, scalable deployment.",
    tech: ["React.js", "JavaScript", "Firebase Hosting", "MongoDB", "Node.js"],
    github: "https://github.com/ayushpatell07/Food-Delivery-Site",
    live: "https://resturant-app-react.web.app/"
  }
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Projects" subtitle="// things I've built" />
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            className="card-gradient rounded-xl p-6 border border-glow group hover:glow-shadow transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <div className="flex gap-2 text-muted-foreground">
                {project.github && <a href={project.github} className="hover:text-primary transition-colors"><Github size={16} /></a>}
                {project.live && <a href={project.live} className="hover:text-primary transition-colors"><ExternalLink size={16} /></a>}
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-2 py-0.5 text-xs font-mono rounded bg-primary/10 text-primary">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
