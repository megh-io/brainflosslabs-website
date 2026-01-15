import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const navItems = [
    { to: '/legal/terms', label: 'Terms of Service' },
    { to: '/legal/privacy-policy', label: 'Privacy Policy' }
];

export function LegalLayout() {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-background text-foreground font-sans pt-24 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-16">
                    {/* Sidebar */}
                    <aside className="lg:sticky lg:top-28 lg:h-fit">
                        <nav className="flex flex-col">
                            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
                                Legal
                            </span>
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `py-2 text-sm transition-colors border-l-2 pl-4 -ml-[2px] ${
                                            isActive
                                                ? 'border-white text-white font-medium'
                                                : 'border-transparent text-muted-foreground hover:text-white hover:border-white/50'
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>
                    </aside>

                    {/* Content */}
                    <main className="min-w-0">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
}
