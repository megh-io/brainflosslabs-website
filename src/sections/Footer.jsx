import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/ui/Logo';

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-12 px-4">
            <div className="container mx-auto flex flex-col items-center justify-between gap-6 md:flex-row">
                <Logo />

                <div className="flex gap-8 text-sm text-muted-foreground">
                    <Link to="/legal/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
                    <Link to="/legal/terms" className="hover:text-white transition-colors">Terms</Link>
                    <Link to="mailto:hi@brainflosslabs.com" className="hover:text-white transition-colors">Contact</Link>
                </div>

                <div className="text-sm text-muted-foreground">
                    © 2026 Brainfloss. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
