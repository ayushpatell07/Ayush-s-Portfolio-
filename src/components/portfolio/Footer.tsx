import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="section-padding border-t border-border">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-2xl font-bold text-foreground mb-2">Let's Connect</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Feel free to reach out for collaborations or just a friendly chat.
      </p>
      <div className="flex items-center justify-center gap-6 mb-8">
        <a href="https://github.com/ayushpatell07" className="text-muted-foreground hover:text-primary transition-colors"><Github size={22} /></a>
        <a href="https://www.linkedin.com/in/ayush-patel-196958288/" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={22} /></a>
        <a href="mailto:ayushpatell070@gmail.com" className="text-muted-foreground hover:text-primary transition-colors"><Mail size={22} /></a>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        
      </p>
    </div>
  </footer>
);

export default Footer;
