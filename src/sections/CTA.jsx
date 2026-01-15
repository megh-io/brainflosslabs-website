import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export function CTA() {
    return (
        <section className="relative overflow-hidden py-24 px-4">
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-black to-black" />

            <div className="container mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl"
                >
                    Transform your training today.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground"
                >
                    Join leading universities and tech companies using BrainflossLabs to deliver immersive, hands-on learning experiences.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                    <Button size="lg" className="h-12 px-8 text-base">
                        Get Started for Free
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="lg" className="h-12 px-8 text-base">
                        Contact Sales
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
