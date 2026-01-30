"use client";

import { use, useEffect, useState } from "react";
import { ArrowLeft, History, FileText, Calendar } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CustomerHistoryPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const { id } = use(params);

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-12 pt-24">
            <div className="max-w-5xl mx-auto">
                <Link href="/customers" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Customers
                </Link>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                            <History size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white">Customer History</h1>
                            <p className="text-gray-400">Viewing history for Customer ID: {id}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <FileText className="text-gray-400" />
                                <h3 className="text-xl font-semibold text-white">Invoice #INV-001</h3>
                            </div>
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">Paid</span>
                        </div>
                        <div className="flex items-center text-gray-400 text-sm gap-6">
                            <span className="flex items-center gap-2"><Calendar size={14} /> Jan 12, 2025</span>
                            <span>$1,200.00</span>
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <FileText className="text-gray-400" />
                                <h3 className="text-xl font-semibold text-white">Invoice #INV-002</h3>
                            </div>
                            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">Pending</span>
                        </div>
                        <div className="flex items-center text-gray-400 text-sm gap-6">
                            <span className="flex items-center gap-2"><Calendar size={14} /> Jan 28, 2025</span>
                            <span>$850.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
