import React from 'react';
import { Hero } from '../sections/Hero';
import { VisualHook } from '../sections/VisualHook';
import { Features } from '../sections/Features';
import { Performance } from '../sections/Performance';
import { CTA } from '../sections/CTA';

export function Home() {
    return (
        <main>
            <Hero />
            <VisualHook />
            <Features />
            <Performance />
            <CTA />
        </main>
    );
}
