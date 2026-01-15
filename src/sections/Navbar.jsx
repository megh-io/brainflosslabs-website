import React from 'react';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <a href="/" className="hover:opacity-80 transition-opacity">
                    <Logo />
                </a>
                {/* <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
                    <a href="#" className="hover:text-white transition-colors">Features</a>
                    <a href="#" className="hover:text-white transition-colors">Pricing</a>
                    <a href="#" className="hover:text-white transition-colors">Enterprise</a>
                    <a href="#" className="hover:text-white transition-colors">Docs</a>
                </div> */}
                <div className="flex items-center gap-4">
                    <a href="https://stage.brainflosslabs.com/" className="text-sm text-muted-foreground hover:text-white transition-colors hidden sm:block">Log in</a>
                    <Button onClick={() => window.location.href = "https://stage.brainflosslabs.com/"} size="sm" className="bg-white text-black hover:bg-gray-200">Sign Up</Button>
                </div>
            </div>
        </nav>
    );
}
