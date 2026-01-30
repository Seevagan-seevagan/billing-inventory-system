"use client";

import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900/90 text-gray-300 py-12 border-t border-gray-800 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        BillFlow
                    </h2>
                    <p className="text-sm text-gray-400">
                        Streamlining billing and inventory for modern businesses. Simple, fast, and secure.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {["Home", "Dashboard", "Products", "Customers"].map((item) => (
                            <li key={item}>
                                <Link href={`/${item.toLowerCase().replace("home", "")}`} className="hover:text-blue-400 transition-colors text-sm">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Contact Us</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-2">
                            <MapPin size={16} className="text-blue-400" /> 123 Business Rd, New York, NY
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone size={16} className="text-blue-400" /> +1 (555) 123-4567
                        </li>
                        <li className="flex items-center gap-2">
                            <Mail size={16} className="text-blue-400" /> support@billflow.com
                        </li>
                    </ul>
                </div>

                {/* Socials */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                            <Facebook size={18} />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                            <Twitter size={18} />
                        </a>
                        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                            <Instagram size={18} />
                        </a>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} BillFlow Inc. All rights reserved.
            </div>
        </footer>
    );
}
