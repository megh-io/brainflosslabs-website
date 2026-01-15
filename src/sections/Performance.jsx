import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Zap, Users } from 'lucide-react';

const stats = [
  {
    label: "Global Uptime",
    value: "99.99%",
    description: "Guaranteed SLA across all regions",
    icon: Globe,
  },
  {
    label: "Deployment Time",
    value: "< 30s",
    description: "From click to classroom ready",
    icon: Zap,
  },
  {
    label: "Concurrent Users",
    value: "100k+",
    description: "Proven scale for massive MOOCs",
    icon: Users,
  },
  {
    label: "Security Compliance",
    value: "SOC2",
    description: "Enterprise-grade data protection",
    icon: ShieldCheck,
  },
];

export function Performance() {
  return (
    <section className="border-y border-white/10 bg-black/50 py-24 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-serif">
            Built for Global Scale
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enterprise infrastructure that scales with your student body.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-white/80">
                {stat.label}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
