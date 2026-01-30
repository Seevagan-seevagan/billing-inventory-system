"use client";

import { useEffect, useState } from "react";
import { fetcher } from "@/utils/api";
import { Users, Package, TrendingUp, DollarSign, Activity, ArrowUpRight, Plus, ArrowRight, BookOpen, FileText, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Modal from "@/components/Modal";

export default function DashboardPage() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        products: 0,
        customers: 0,
        totalValue: 0, // Mocked for now as we don't have a direct endpoint
    });
    const [loading, setLoading] = useState(true);
    const [isDocsOpen, setIsDocsOpen] = useState(false);

    useEffect(() => {
        // Fetch counts in parallel
        Promise.all([
            fetcher("/products").catch(() => []),
            fetcher("/customers").catch(() => [])
        ]).then(([productsData, customersData]) => {
            // Calculate total inventory value from products
            const value = Array.isArray(productsData)
                ? productsData.reduce((acc: number, curr: any) => acc + (curr.price * curr.stock), 0)
                : 0;

            setStats({
                products: Array.isArray(productsData) ? productsData.length : 0,
                customers: Array.isArray(customersData) ? customersData.length : 0,
                totalValue: value
            });
        }).finally(() => setLoading(false));
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-12 pt-24">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="max-w-7xl mx-auto"
            >
                {/* Welcome Section */}
                <motion.div variants={itemVariants} className="mb-10">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Welcome back, <span className="text-blue-500">{user?.name || "Admin"}</span>
                    </h1>
                    <p className="text-gray-400 text-lg">Here's what's happening with your business today.</p>
                </motion.div>

                {/* KPI Cards */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-gradient-to-br from-blue-600/20 to-blue-900/10 border border-blue-500/20 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Package size={100} />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-blue-400 mb-2 font-medium">
                                <Package size={20} /> Total Products
                            </div>
                            <div className="text-4xl font-bold text-white mb-1">
                                {loading ? "..." : stats.products}
                            </div>
                            <div className="text-sm text-gray-400">Items in inventory</div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-600/20 to-purple-900/10 border border-purple-500/20 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Users size={100} />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-purple-400 mb-2 font-medium">
                                <Users size={20} /> Total Customers
                            </div>
                            <div className="text-4xl font-bold text-white mb-1">
                                {loading ? "..." : stats.customers}
                            </div>
                            <div className="text-sm text-gray-400">Active profiles</div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-600/20 to-green-900/10 border border-green-500/20 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <DollarSign size={100} />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-green-400 mb-2 font-medium">
                                <TrendingUp size={20} /> Inventory Value
                            </div>
                            <div className="text-4xl font-bold text-white mb-1">
                                {loading ? "..." : `$${stats.totalValue.toLocaleString()}`}
                            </div>
                            <div className="text-sm text-gray-400">Estimated stock value</div>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Quick Actions */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <Activity size={20} className="text-blue-500" /> Quick Actions
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Link href="/products" className="group p-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-[1.02] flex flex-col justify-between h-40">
                                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl w-fit group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    <Plus size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:translate-x-1 transition-transform">Add New Product</h3>
                                    <p className="text-sm text-gray-400 mt-1">Update your inventory catalog</p>
                                </div>
                            </Link>

                            <Link href="/customers" className="group p-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-[1.02] flex flex-col justify-between h-40">
                                <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl w-fit group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    <Users size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:translate-x-1 transition-transform">Add New Customer</h3>
                                    <p className="text-sm text-gray-400 mt-1">Register a new client profile</p>
                                </div>
                            </Link>
                        </div>

                        <div className="mt-8 p-6 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/10 rounded-2xl flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-white">Need help getting started?</h3>
                                <p className="text-gray-400 text-sm mt-1">Check out our documentation for more details.</p>
                            </div>
                            <button
                                onClick={() => setIsDocsOpen(true)}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                            >
                                <BookOpen size={16} /> View Docs
                            </button>
                        </div>
                    </motion.div>

                    {/* Recent Activity / Links */}
                    <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h2 className="text-xl font-bold text-white mb-6">Navigation</h2>
                        <nav className="space-y-2">
                            <Link href="/products" className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors group">
                                <div className="flex items-center gap-3">
                                    <Package size={20} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
                                    <span className="font-medium">All Products</span>
                                </div>
                                <ArrowRight size={16} className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <Link href="/customers" className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors group">
                                <div className="flex items-center gap-3">
                                    <Users size={20} className="text-gray-500 group-hover:text-purple-400 transition-colors" />
                                    <span className="font-medium">All Customers</span>
                                </div>
                                <ArrowRight size={16} className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <div className="h-px bg-white/10 my-2" />

                            <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors group text-left">
                                <div className="flex items-center gap-3">
                                    <Activity size={20} className="text-gray-500 group-hover:text-green-400 transition-colors" />
                                    <span className="font-medium">System Status</span>
                                </div>
                                <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">Optimal</span>
                            </button>
                        </nav>
                    </motion.div>
                </div>
            </motion.div>

            {/* Documentation Modal */}
            <Modal
                isOpen={isDocsOpen}
                onClose={() => setIsDocsOpen(false)}
                title="Quick Access Documentation"
            >
                <div className="space-y-6">
                    <p className="text-gray-300 leading-relaxed">
                        Welcome to the specific documentation for your inventory/billing dashboard.
                        Here you can find quick guides to get started.
                    </p>

                    <div className="space-y-3">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                            <h4 className="font-bold text-white mb-1 flex items-center gap-2">
                                <Package size={16} className="text-blue-400" /> Managing Products
                            </h4>
                            <p className="text-sm text-gray-400 mb-2">Learn how to add, edit and track current stock.</p>
                            <div className="text-blue-400 text-xs flex items-center gap-1 group-hover:underline">Read Guide <ArrowRight size={12} /></div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                            <h4 className="font-bold text-white mb-1 flex items-center gap-2">
                                <Users size={16} className="text-purple-400" /> Customer Management
                            </h4>
                            <p className="text-sm text-gray-400 mb-2">Handling customer profiles and histories.</p>
                            <div className="text-purple-400 text-xs flex items-center gap-1 group-hover:underline">Read Guide <ArrowRight size={12} /></div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                            <h4 className="font-bold text-white mb-1 flex items-center gap-2">
                                <FileText size={16} className="text-green-400" /> Invoicing & Billing
                            </h4>
                            <p className="text-sm text-gray-400 mb-2">Generating and sending invoices to clients.</p>
                            <div className="text-green-400 text-xs flex items-center gap-1 group-hover:underline">Read Guide <ArrowRight size={12} /></div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex justify-end">
                        <button
                            onClick={() => window.open('https://docs.example.com', '_blank')}
                            className="text-sm text-gray-400 hover:text-white flex items-center gap-2"
                        >
                            <ExternalLink size={14} /> Visit Full Documentation Hub
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
