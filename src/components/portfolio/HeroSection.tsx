import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Grid background with radial fade */}
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
      }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-sm tracking-widest uppercase text-primary mb-4">
            &lt;Hello World /&gt;
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Ayush</span>{" "}
            <span className="text-gradient">Patel</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            B.Tech Computer Science & Engineering Student
          </p>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto mb-10 font-mono">
            Passionate about building impactful software solutions and constantly learning new technologies.
          </p>

          <div className="flex items-center justify-center gap-4 mb-16">
            <a href="#about" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
              Explore Portfolio
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-glow text-foreground font-semibold text-sm hover:bg-secondary transition-colors">
              Get in Touch
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 text-muted-foreground">
            <a href="https://github.com/ayushpatell07" className="hover:text-primary transition-colors"><Github size={20} /></a>
            <a href="https://www.linkedin.com/in/ayush-patel-196958288/" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:ayushpatell070@gmail.com" className="hover:text-primary transition-colors"><Mail size={20} /></a>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="text-muted-foreground" size={20} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
