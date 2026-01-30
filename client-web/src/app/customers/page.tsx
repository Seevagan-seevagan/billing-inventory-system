"use client";

import { useEffect, useState, useRef } from "react";
import { fetcher, API_URL } from "@/utils/api";
import { Users, Search, Plus, Loader2, Mail, Phone, MapPin, MoreHorizontal, Save, Trash2, Edit, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Modal from "@/components/Modal";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    address: string;
}

export default function CustomersPage() {
    const { token } = useAuth();
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState("");

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [currentCustomerId, setCurrentCustomerId] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    // Dropdown State
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);

    const refreshCustomers = () => {
        fetcher("/customers")
            .then(setCustomers)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        refreshCustomers();
    }, []);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (openMenuId !== null && !(event.target as Element).closest('.menu-trigger')) {
                setOpenMenuId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [openMenuId]);

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleOpenAddModal = () => {
        setIsEditMode(false);
        setFormData({ name: "", email: "", phone: "", address: "" });
        setCurrentCustomerId(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (customer: Customer) => {
        setIsEditMode(true);
        setFormData({
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
        });
        setCurrentCustomerId(customer.id);
        setIsModalOpen(true);
        setOpenMenuId(null);
    };

    const handleDeleteCustomer = async (id: number) => {
        if (!confirm("Are you sure you want to delete this customer?")) return;

        try {
            const res = await fetch(`${API_URL}/customers/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (!res.ok) throw new Error("Failed to delete customer");

            setCustomers(customers.filter(c => c.id !== id));
            setOpenMenuId(null);
        } catch (err: any) {
            alert(err.message);
        }
    };

    const handleSaveCustomer = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const url = isEditMode
                ? `${API_URL}/customers/${currentCustomerId}`
                : `${API_URL}/customers`;

            const method = isEditMode ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to save customer");
            }

            // Success
            setIsModalOpen(false);
            refreshCustomers();
        } catch (err: any) {
            alert(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-12 pt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto"
            >
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Customer Management</h1>
                        <p className="text-gray-400">View and manage your customer details and history.</p>
                    </div>
                    <button
                        onClick={handleOpenAddModal}
                        className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all font-medium shadow-lg shadow-blue-500/20 active:scale-95"
                    >
                        <Plus size={20} /> Add Customer
                    </button>
                </div>

                {/* Search Bar */}
                <div className="relative mb-8">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search customers by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner"
                    />
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="animate-spin text-blue-500" size={48} />
                    </div>
                ) : error ? (
                    <div className="p-6 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-center gap-3">
                        <div className="p-2 bg-red-500/20 rounded-full">!</div>
                        Error loading customers: {error}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCustomers.map((customer, idx) => (
                            <motion.div
                                key={customer.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
                            >
                                <div className="absolute top-4 right-4 z-10">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenMenuId(openMenuId === customer.id ? null : customer.id);
                                        }}
                                        className="menu-trigger p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                                    >
                                        <MoreHorizontal size={20} />
                                    </button>

                                    <AnimatePresence>
                                        {openMenuId === customer.id && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                className="absolute right-0 top-full mt-2 w-48 bg-[#111] border border-white/10 rounded-xl shadow-xl overflow-hidden z-20"
                                            >
                                                <button
                                                    onClick={() => handleOpenEditModal(customer)}
                                                    className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center gap-2"
                                                >
                                                    <Edit size={16} /> Edit Details
                                                </button>
                                                <Link
                                                    href={`/customers/${customer.id}`}
                                                    className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center gap-2"
                                                >
                                                    <History size={16} /> View History
                                                </Link>
                                                <button
                                                    onClick={() => handleDeleteCustomer(customer.id)}
                                                    className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 flex items-center gap-2 border-t border-white/5"
                                                >
                                                    <Trash2 size={16} /> Delete Customer
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Main Card Content */}
                                <div className="flex items-center gap-4 mb-6 pr-8">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                        {customer.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white leading-tight truncate max-w-[160px]">{customer.name}</h3>
                                        <span className="text-xs text-blue-400 font-medium px-2 py-0.5 bg-blue-400/10 rounded-full mt-1 inline-block">Active Customer</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-gray-300 p-2 rounded-lg hover:bg-white/5 transition-colors">
                                        <Mail size={16} className="text-gray-500" />
                                        <span className="truncate">{customer.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-300 p-2 rounded-lg hover:bg-white/5 transition-colors">
                                        <Phone size={16} className="text-gray-500" />
                                        <span>{customer.phone || "No phone added"}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-300 p-2 rounded-lg hover:bg-white/5 transition-colors">
                                        <MapPin size={16} className="text-gray-500" />
                                        <span className="truncate">{customer.address || "No address provided"}</span>
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
                                    <Link
                                        href={`/customers/${customer.id}`}
                                        className="text-sm text-gray-400 hover:text-white transition-colors hover:underline"
                                    >
                                        View History
                                    </Link>
                                    <button
                                        onClick={() => handleOpenEditModal(customer)}
                                        className="px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                                    >
                                        Edit Details
                                    </button>
                                </div>
                            </motion.div>
                        ))}

                        {filteredCustomers.length === 0 && (
                            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
                                <div className="p-4 bg-white/5 rounded-full mb-4">
                                    <Search size={32} className="text-gray-500" />
                                </div>
                                <h3 className="text-lg font-medium text-white mb-1">No customers found</h3>
                                <p className="text-gray-400 max-w-sm">We couldn't find any customers matching your search criteria.</p>
                            </div>
                        )}
                    </div>
                )}
            </motion.div>

            {/* Add/Edit Customer Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={isEditMode ? "Edit Customer Details" : "Add New Customer"}
            >
                <form onSubmit={handleSaveCustomer} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="e.g. John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            placeholder="e.g. john@example.com"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Address</label>
                            <input
                                type="text"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                placeholder="City, Country"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {submitting ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <>
                                <Save size={20} />
                                {isEditMode ? "Save Changes" : "Create Customer"}
                            </>
                        )}
                    </button>
                </form>
            </Modal>
        </div>
    );
}
