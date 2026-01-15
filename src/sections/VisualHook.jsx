import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Activity, Users, Server, Globe } from 'lucide-react';

export function VisualHook() {
    return (
        <section className="relative z-20 -mt-20 pb-20 px-4">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40, rotateX: -10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative mx-auto max-w-5xl perspective-1000"
                >
                    {/* Main Dashboard Card */}
                    <div className="relative rounded-xl border border-white/10 bg-black/60 p-2 backdrop-blur-xl shadow-2xl ring-1 ring-white/10">
                        <div className="absolute -top-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                        <div className="absolute -bottom-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                        <div className="rounded-lg bg-black/40 p-6">
                            <div className="mb-8 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded-full bg-red-500" />
                                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                                    <div className="h-3 w-3 rounded-full bg-green-500" />
                                </div>
                                <div className="text-xs text-muted-foreground">BrainflossLabs-dashboard.exe</div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-3">
                                <Card className="bg-white/5 border-white/5">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground">Active Classrooms</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold text-white">1,248</div>
                                        <div className="text-xs text-green-500 flex items-center mt-1">
                                            <Activity className="mr-1 h-3 w-3" /> +12% from last hour
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="bg-white/5 border-white/5">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground">Server Load</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold text-white">42%</div>
                                        <div className="text-xs text-muted-foreground mt-1">Optimal performance</div>
                                        <div className="mt-2 h-1 w-full rounded-full bg-white/10">
                                            <div className="h-full w-[42%] rounded-full bg-white" />
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="bg-white/5 border-white/5">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm font-medium text-muted-foreground">Global Regions</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold text-white">12</div>
                                        <div className="text-xs text-muted-foreground mt-1 flex items-center">
                                            <Globe className="mr-1 h-3 w-3" /> All systems operational
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="mt-6 rounded-lg border border-white/5 bg-white/5 p-4">
                                <div className="mb-4 flex items-center justify-between">
                                    <h4 className="text-sm font-medium text-white">Recent Deployments</h4>
                                    <span className="text-xs text-muted-foreground">Live Feed</span>
                                </div>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                                <span className="text-muted-foreground">Lab_Environment_{100 + i}</span>
                                            </div>
                                            <span className="text-white/50">Just now</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute -inset-4 -z-10 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl opacity-50" />
                </motion.div>
            </div>
        </section>
    );
}
