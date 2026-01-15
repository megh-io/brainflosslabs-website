import React from 'react';
import { cn } from '../../lib/utils';

export function Logo({ className, showText = true }) {
    return (
        <div className={cn("flex items-center gap-2.5", className)}>
            <div className="relative flex h-8 w-8 items-center justify-center">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-500 opacity-20 blur-sm" />
                <div className="relative h-full w-full rounded-xl border border-white/10 bg-black/50 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                    {/* Abstract Cloud/Book Shape */}
                    <img src="/bflabs-icon.png" alt="Brainflosslabs " />

                    {/* Glint */}
                    <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-white/20 blur-sm" />
                </div>
            </div>
            {showText && (
                <span className="flex flex-col font-serif text-white font-bold text-lg leading-none">
                    <span>
                        Brainfloss
                    </span>
                    <span className='text-[#ee6331]'>
                        Labs
                    </span>
                </span>
            )}
        </div>
    );
}
