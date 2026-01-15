import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-20">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-black to-black" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="mt-10 container relative z-10 flex flex-col items-center px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="mb-6 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        New: Multi-Region Deployment Support
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
                >
                    The Operating System for <br className="hidden sm:block" />
                    Virtual Classrooms.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-6 max-w-3xl text-lg text-muted-foreground sm:text-xl"
                >
                    Spin up thousands of student environments in seconds. Automate costs, manage access, and deliver hands-on learning without the infrastructure headache.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-10 mb-24 flex flex-col gap-4 sm:flex-row"
                >
                    <Button variant="secondary" size="lg" className="h-12 px-8 text-base">
                        Schedule Demo
                    </Button>
                    <Button size="lg" className="h-12 px-8 text-base">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
