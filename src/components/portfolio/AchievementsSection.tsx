import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Trophy } from "lucide-react";

const achievements = [
  "Solved 500+ problems on LeetCode & GeeksforGeeks",
  "Participated in a university-level hackathon",
  "TryHackMe: Rank Global Top 25% , completed 35+ labs, earned 7 badges, with 100+ days learning streak in cybersecurity",
  "Maintained a 100+ days continuous learning streak on LeetCode & GeeksforGeeks",
  "Active open-source contributor on GitHub",
];

const AchievementsSection = () => (
  <section id="achievements" className="section-padding">
    <div className="max-w-5xl mx-auto">
      <SectionHeading title="Achievements" subtitle="// milestones" />
      <div className="space-y-4">
        {achievements.map((item, i) => (
          <motion.div
            key={i}
            className="card-gradient rounded-xl p-5 border border-glow flex items-center gap-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Trophy className="text-primary shrink-0" size={20} />
            <p className="text-sm text-foreground">{item}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
