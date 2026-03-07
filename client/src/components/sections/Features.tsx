import { motion } from "framer-motion";
import { Zap, Shield, BarChart3, Layers, Globe, Smartphone } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built on a modern edge network ensuring sub-millisecond response times globally."
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Enterprise-grade encryption and automated threat detection built right in."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time insights and customizable dashboards to track your key metrics."
  },
  {
    icon: Layers,
    title: "Seamless Integration",
    description: "Connect with your favorite tools via our robust API and one-click plugins."
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy everywhere instantly. We handle the complex infrastructure for you."
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "Flawless experiences across all devices with responsive, adaptive layouts."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            Why Choose Us
          </h2>
          <h3 className="text-3xl md:text-5xl font-black mb-6">
            Everything you need to <span className="text-gradient">succeed.</span>
          </h3>
          <p className="text-lg text-muted-foreground">
            We've thoughtfully designed every feature to help your team work faster, 
            smarter, and more efficiently. Focus on building, we'll handle the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card p-8 rounded-3xl border border-border/50 hover-card-effect relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110 -z-10" />
              
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <feature.icon className="w-7 h-7" />
              </div>
              
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
