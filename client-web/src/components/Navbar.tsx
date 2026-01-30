"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, LayoutDashboard, Package, Users, Menu, X, LogIn, LogOut } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();

    const navLinks = [
        { name: "Home", href: "/", icon: Home, public: true },
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, public: false },
        { name: "Products", href: "/products", icon: Package, public: false },
        { name: "Customers", href: "/customers", icon: Users, public: false },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-lg transition-all duration-300">
                <div className="flex justify-between items-center px-6 py-3">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        BillFlow
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-2">
                        {navLinks.filter(link => link.public || user).map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={clsx(
                                        "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors",
                                        isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <link.icon size={18} />
                                    {link.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-highlight"
                                            className="absolute inset-0 bg-blue-50 rounded-full -z-10"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Auth Button */}
                    <div className="hidden md:block pl-6 border-l border-gray-200 ml-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-600">Hi, {user.name}</span>
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-600 hover:text-white rounded-full text-sm font-medium transition-all"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link href="/login" className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
                                    Login
                                </Link>
                                <Link href="/register" className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-500/20">
                                    <LogIn size={16} /> Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden flex flex-col space-y-2 px-6 pb-6 pt-2"
                    >
                        {navLinks.filter(link => link.public || user).map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-all"
                                onClick={() => setIsOpen(false)}
                            >
                                <link.icon size={20} />
                                {link.name}
                            </Link>
                        ))}
                        <div className="h-px bg-white/10 my-2" />
                        {user ? (
                            <button
                                onClick={() => { logout(); setIsOpen(false); }}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-all w-full text-left"
                            >
                                <LogOut size={20} /> Logout
                            </button>
                        ) : (
                            <>
                                <Link href="/login" className="block px-4 py-3 text-center text-gray-300 hover:bg-white/10 rounded-lg" onClick={() => setIsOpen(false)}>Login</Link>
                                <Link href="/register" className="block px-4 py-3 text-center bg-blue-600 text-white rounded-lg font-bold" onClick={() => setIsOpen(false)}>Create Account</Link>
                            </>
                        )}
                    </motion.div>
                )}
            </div>
        </nav>
    );
}
