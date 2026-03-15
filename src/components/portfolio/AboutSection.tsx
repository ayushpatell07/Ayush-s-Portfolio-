import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { User, GraduationCap, Heart } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    { 
      icon: User, 
      label: "Personal Intro", 
      text: "I am Ayush Patel, a passionate aspiring software engineer dedicated to creating clean, efficient, and user-centric applications." 
    },
    { 
      icon: GraduationCap, 
      label: "Academic & Career", 
      text: "Currently pursuing a B.Tech in Computer Science & Engineering From Lovely Professional University. My goal is to build impactful solutions and scale systems across the full stack." 
    },
    { 
      icon: Heart, 
      label: "Interests", 
      text: "Beyond coding, I have a deep interest in exploring new cultures, avidly following tech trends, and finding creative ways to solve everyday problems." 
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Me" subtitle="// introduction" />
        
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              className="card-gradient rounded-xl p-6 border border-glow glow-shadow flex flex-col items-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <item.icon className="text-primary mb-4" size={28} />
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.label}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
