import { motion } from "framer-motion";

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div
    className="mb-14"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <p className="font-mono text-xs tracking-widest uppercase text-primary mb-2">{subtitle || ""}</p>
    <h2 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
    <div className="mt-3 h-1 w-12 rounded-full bg-primary" />
  </motion.div>
);

export default SectionHeading;

