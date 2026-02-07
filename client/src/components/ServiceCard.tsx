import { motion } from "framer-motion";
import { Bot, Cpu, Zap, BarChart, Database, Network } from "lucide-react";

const icons: Record<string, any> = {
  Bot,
  Cpu,
  Zap,
  BarChart,
  Database,
  Network
};

interface ServiceCardProps {
  title: string;
  description: string;
  iconName: string;
  index: number;
}

export function ServiceCard({ title, description, iconName, index }: ServiceCardProps) {
  const Icon = icons[iconName] || Zap;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative p-8 rounded-2xl bg-card/20 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:bg-card/40 backdrop-blur-sm"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-primary/30">
          <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed group-hover:text-white/80 transition-colors">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
