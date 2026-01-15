import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Clock, Shield, Copy, LayoutDashboard, Terminal, Calendar, Users, FileCode, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

const features = [
    {
        id: 'provisioning',
        title: "Instant Provisioning",
        description: "Deploy Windows and Linux labs instantly. No waiting, no manual setup.",
        icon: Zap,
        visual: () => (
            <div className="relative h-full w-full rounded-xl bg-black/80 p-4 font-mono text-xs text-green-400 border border-white/10 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-6 bg-white/5 flex items-center px-2 gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="mt-6 space-y-1">
                    <p><span className="text-blue-400">➜</span> <span className="text-purple-400">~</span> BrainflossLabs deploy --lab=ubuntu-22.04</p>
                    <p className="text-white/50">Initializing environment...</p>
                    <p className="text-white/50">Allocating resources...</p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <p className="text-green-400">✔ Instance created (140ms)</p>
                        <p className="text-green-400">✔ Network configured</p>
                        <p className="text-green-400">✔ SSH keys injected</p>
                        <p><span className="text-blue-400">➜</span> <span className="text-purple-400">~</span> _</p>
                    </motion.div>
                </div>
            </div>
        )
    },
    {
        id: 'scheduling',
        title: "Smart Scheduling",
        description: "Auto-shutdown and wake-on-demand to eliminate idle cloud costs.",
        icon: Clock,
        visual: () => (
            <div className="relative h-full w-full flex items-center justify-center">
                <div className="relative w-64 h-64 rounded-full border-2 border-white/5 flex items-center justify-center">
                    <div className="absolute inset-0 border-2 border-blue-500/30 rounded-full border-t-blue-500 animate-spin duration-[10s]" />
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white mb-1">Auto</div>
                        <div className="text-sm text-blue-400">SAVING MODE</div>
                    </div>
                    {/* Orbiting elements */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0"
                    >
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black border border-white/10 p-2 rounded-lg text-xs text-white">
                            <Calendar className="w-4 h-4 mb-1 mx-auto text-blue-400" />
                            Schedule
                        </div>
                    </motion.div>
                </div>
            </div>
        )
    },
    {
        id: 'access',
        title: "Role-Based Access",
        description: "Granular permissions for Admins, Instructors, and Students.",
        icon: Shield,
        visual: () => (
            <div className="grid gap-4 w-full max-w-sm mx-auto">
                {['Admin', 'Instructor', 'Student'].map((role, i) => (
                    <motion.div
                        key={role}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10"
                    >
                        <div className="flex items-center gap-3">
                            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center",
                                role === 'Admin' ? "bg-red-500/20 text-red-400" :
                                    role === 'Instructor' ? "bg-blue-500/20 text-blue-400" :
                                        "bg-green-500/20 text-green-400"
                            )}>
                                <Users className="w-4 h-4" />
                            </div>
                            <span className="text-white font-medium">{role}</span>
                        </div>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            {role !== 'Student' && <div className="w-2 h-2 rounded-full bg-green-500" />}
                            {role === 'Admin' && <div className="w-2 h-2 rounded-full bg-green-500" />}
                        </div>
                    </motion.div>
                ))}
            </div>
        )
    },
    {
        id: 'templates',
        title: "Universal Templates",
        description: "Build once, deploy to thousands. Reusable VM blueprints.",
        icon: Copy,
        visual: () => (
            <div className="relative h-full w-full flex items-center justify-center">
                <div className="relative">
                    <motion.div
                        className="absolute inset-0 bg-blue-500/20 blur-xl rounded-lg"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="relative bg-black border border-white/20 p-6 rounded-xl w-64">
                        <FileCode className="w-10 h-10 text-blue-400 mb-4" />
                        <div className="h-2 w-24 bg-white/20 rounded mb-2" />
                        <div className="h-2 w-32 bg-white/10 rounded mb-4" />
                        <div className="space-y-2">
                            <div className="h-1 w-full bg-white/5 rounded" />
                            <div className="h-1 w-full bg-white/5 rounded" />
                            <div className="h-1 w-2/3 bg-white/5 rounded" />
                        </div>
                    </div>
                    {/* Clones */}
                    <motion.div
                        className="absolute top-2 -right-4 bg-black border border-white/10 p-6 rounded-xl w-64 -z-10 opacity-50 scale-95"
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute top-4 -right-8 bg-black border border-white/10 p-6 rounded-xl w-64 -z-20 opacity-25 scale-90"
                        animate={{ x: [0, 20, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0.1 }}
                    />
                </div>
            </div>
        )
    },
    {
        id: 'orchestration',
        title: "Unified Orchestration",
        description: "Manage users, resources, and billing from a single command center.",
        icon: LayoutDashboard,
        visual: () => (
            <div className="w-full h-full bg-black/50 rounded-xl border border-white/10 p-4 flex flex-col gap-4">
                <div className="flex gap-4">
                    <div className="flex-1 h-24 bg-white/5 rounded-lg border border-white/5 p-3">
                        <Activity className="w-5 h-5 text-green-400 mb-2" />
                        <div className="text-2xl font-bold text-white">98.2%</div>
                        <div className="text-xs text-white/40">Health Score</div>
                    </div>
                    <div className="flex-1 h-24 bg-white/5 rounded-lg border border-white/5 p-3">
                        <Users className="w-5 h-5 text-blue-400 mb-2" />
                        <div className="text-2xl font-bold text-white">4.2k</div>
                        <div className="text-xs text-white/40">Active Users</div>
                    </div>
                </div>
                <div className="flex-1 bg-white/5 rounded-lg border border-white/5 p-3 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-end justify-between px-4 pb-4 opacity-30">
                        {[40, 70, 50, 90, 60, 80, 40].map((h, i) => (
                            <motion.div
                                key={i}
                                className="w-8 bg-blue-500 rounded-t"
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        )
    },
];

export function Features() {
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section className="py-32 px-4 bg-black relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto">
                <div className="mb-20 text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-serif mb-6">
                        Engineered for Education
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        A complete operating system designed to handle the complexity of modern virtual classrooms.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Feature List */}
                    <div className="space-y-4">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                onMouseEnter={() => setActiveFeature(index)}
                                className={cn(
                                    "group relative p-6 rounded-xl cursor-pointer transition-all duration-300 border",
                                    activeFeature === index
                                        ? "bg-white/5 border-white/10 shadow-2xl"
                                        : "bg-transparent border-transparent hover:bg-white/5"
                                )}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={cn(
                                        "p-3 rounded-lg transition-colors duration-300",
                                        activeFeature === index ? "bg-white text-black" : "bg-white/5 text-white group-hover:bg-white/10"
                                    )}>
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className={cn(
                                            "text-xl font-bold mb-2 transition-colors",
                                            activeFeature === index ? "text-white" : "text-white/60 group-hover:text-white"
                                        )}>
                                            {feature.title}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                                {/* Active Indicator */}
                                {activeFeature === index && (
                                    <motion.div
                                        layoutId="activeFeature"
                                        className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-l-xl"
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Right: Dynamic Visual */}
                    <div className="relative h-[600px] w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden p-8">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeFeature}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 1.05, y: -20 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="h-full w-full flex items-center justify-center"
                            >
                                {features[activeFeature].visual()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
