"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  BarChart,
  Play,
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Settings,
  X,
  CreditCard,
  Target,
  PieChart,
  BellRing,
  CheckCircle2,
  TrendingUp,
  AlertCircle
} from "lucide-react";

// --- Hero Carousel Data ---
const SLIDES = [
  {
    id: 1,
    badge: "🚀 New Version 2.0",
    title: "Smart Inventory Management",
    subtitle: "Simplified.",
    description: "Manage your products, customers, and invoices in one seamless platform with real-time analytics.",
    cta: "Get Started",
    ctaLink: "/dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070",
    imageGradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    id: 2,
    badge: "⚡ Lightning Fast",
    title: "Automate Your Billing",
    subtitle: "Effortlessly.",
    description: "Create professional invoices in seconds and track payments with automated reminders.",
    cta: "View Products",
    ctaLink: "/products",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2072",
    imageGradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: 3,
    badge: "🛡️ Enterprise Secure",
    title: "Scale Your Business",
    subtitle: "Securely.",
    description: "Enterprise-grade security and role-based access control to keep your business data safe.",
    cta: "Contact Sales",
    ctaLink: "/register",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070",
    imageGradient: "from-orange-500/20 to-red-500/20"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // --- Dynamic Content based on Active Tab ---
  const renderTabContent = () => {
    switch (activeTab) {
      case "products":
        return (
          <div className="grid grid-cols-12 gap-6 p-1">
            <div className="col-span-12 md:col-span-8 space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-white font-bold">Top Selling Products</h4>
                <button className="text-xs text-blue-400 bg-blue-400/10 px-2 py-1 rounded hover:bg-blue-400/20 transition-colors">Export Report</button>
              </div>
              {[1, 2, 3].map((i) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  key={i} className="flex items-center justify-between p-4 bg-[#111] border border-white/5 hover:border-blue-500/30 rounded-xl group transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <Package size={20} />
                    </div>
                    <div>
                      <div className="font-medium text-white">Premium Wireless Headset</div>
                      <div className="text-xs text-gray-500">Stock: 124 units • SKU-8832</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-white">$1,240.00</div>
                    <div className="text-xs text-green-400 flex items-center justify-end gap-1"><TrendingUp size={10} /> +12%</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="col-span-12 md:col-span-4 space-y-4">
              <div className="p-5 bg-[#111] border border-white/5 rounded-xl">
                <div className="text-gray-400 text-sm mb-4 font-medium flex items-center gap-2"><AlertCircle size={14} className="text-orange-400" /> Low Stock Alert</div>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">MacBook Stand</span>
                    <span className="text-orange-400 font-bold">4 Left</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-full w-[15%]" />
                  </div>
                  <button className="w-full py-2 text-xs font-bold text-center border border-white/10 rounded-lg hover:bg-white/5 transition-colors">Restock Now</button>
                </div>
              </div>
              <div className="p-5 bg-gradient-to-br from-blue-600/20 to-blue-900/10 border border-blue-500/20 rounded-xl">
                <div className="text-blue-300 text-sm mb-1">Total Inventory Value</div>
                <div className="text-3xl font-bold text-white">$48,250</div>
              </div>
            </div>
          </div>
        );
      case "customers":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                key={i} className="p-5 bg-[#111] border border-white/5 hover:border-purple-500/30 rounded-xl flex items-center gap-4 transition-all"
              >
                <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-xl">
                  {["JD", "AS", "MJ", "RK"][i - 1]}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-white text-lg">{["John Doe", "Alice Smith", "Michael Jordan", "Robert Kiyosaki"][i - 1]}</div>
                  <div className="text-xs text-gray-500 mb-2">Joined Jan 2024</div>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-wider">Active</span>
                    <span className="px-2 py-0.5 rounded-md bg-white/5 text-gray-400 text-[10px] font-bold uppercase tracking-wider">Premium</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        );
      case "invoices":
        return (
          <div className="space-y-4 p-1">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                <div className="text-green-400 text-sm mb-1">Paid</div>
                <div className="text-2xl font-bold text-white">45</div>
              </div>
              <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl text-center">
                <div className="text-orange-400 text-sm mb-1">Pending</div>
                <div className="text-2xl font-bold text-white">12</div>
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
                <div className="text-red-400 text-sm mb-1">Overdue</div>
                <div className="text-2xl font-bold text-white">3</div>
              </div>
            </div>

            <div className="bg-[#111] border border-white/5 rounded-xl overflow-hidden">
              <div className="grid grid-cols-5 gap-4 p-3 bg-white/5 text-xs text-gray-400 font-medium uppercase tracking-wider border-b border-white/5">
                <div className="col-span-2">Client</div>
                <div>Date</div>
                <div>Amount</div>
                <div className="text-right">Status</div>
              </div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="grid grid-cols-5 gap-4 p-4 border-b border-white/5 text-sm items-center hover:bg-white/[0.02] transition-colors">
                  <div className="col-span-2 font-medium text-white flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    tech_client_{i}.inc
                  </div>
                  <div className="text-gray-500">Oct {10 + i}, 2024</div>
                  <div className="text-white font-mono">${(1200 * i).toLocaleString()}</div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${i % 2 === 0 ? "bg-green-500/10 text-green-400" : "bg-orange-500/10 text-orange-400"}`}>
                      {i % 2 === 0 ? "PAID" : "PENDING"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default: // Overview
        return (
          <div className="grid grid-cols-12 gap-6 p-1">
            {/* Metrics Row */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
              {[
                { label: "Total Revenue", val: "$124,500", color: "bg-blue-500", icon: DollarSign },
                { label: "Active Users", val: "1,240", color: "bg-purple-500", icon: Users },
                { label: "New Signups", val: "+145", color: "bg-green-500", icon: UserPlus }
              ].map((item, i) => (
                <div key={i} className="h-32 bg-[#111] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors group relative overflow-hidden">
                  <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${item.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`} />

                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className={`w-10 h-10 rounded-xl ${item.color}/10 border border-${item.color}/20 flex items-center justify-center`}>
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    </div>
                    <div className="px-2 py-1 rounded bg-white/5 text-xs text-green-400 flex items-center gap-1">
                      <TrendingUp size={10} /> +12%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors relative z-10">{item.val}</div>
                  <div className="text-sm text-gray-500 relative z-10">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Main Chart Area */}
            <div className="col-span-12 md:col-span-8 h-80 bg-[#111] border border-white/5 rounded-xl p-6 relative overflow-hidden group">
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div>
                  <h4 className="text-white font-bold text-lg">Revenue Growth</h4>
                  <p className="text-xs text-gray-500">Monthly breakdown regarding invoices</p>
                </div>
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-xs text-gray-500">Income</span>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 top-20 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none" />

              <div className="flex items-end justify-between h-52 gap-3 pb-2 px-2 relative z-10">
                {[30, 45, 25, 60, 75, 50, 65, 80, 55, 40, 70, 45, 60, 50].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.03, duration: 0.5 }}
                    className="w-full bg-white/10 hover:bg-blue-500 rounded-t-sm transition-colors cursor-pointer relative group/bar"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                      ${h}k
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Side List */}
            <div className="col-span-12 md:col-span-4 h-80 bg-[#111] border border-white/5 rounded-xl p-0 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-white/5 flex justify-between items-center">
                <h4 className="text-white font-bold">Recent Activities</h4>
                <BellRing size={14} className="text-gray-500" />
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {[
                  { text: "New order #1023 received", time: "2 min ago", color: "bg-blue-500" },
                  { text: "Server maintenance completed", time: "1 hr ago", color: "bg-green-500" },
                  { text: "Stock alert: MacBook Stand", time: "3 hrs ago", color: "bg-orange-500" },
                  { text: "New user registered", time: "5 hrs ago", color: "bg-purple-500" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-start group cursor-pointer">
                    <div className="mt-1.5 min-w-[8px] h-2 rounded-full bg-white/10 group-hover:bg-blue-500 transition-colors" />
                    <div>
                      <div className="text-sm text-gray-300 group-hover:text-white transition-colors">{item.text}</div>
                      <div className="text-xs text-gray-600">{item.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  // Helper icons for renderer
  const DollarSign = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
  const UserPlus = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" /></svg>

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">

      {/* --- Background Effects --- */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-[0.03]" />
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10">

        {/* --- Hero Section with Carousel --- */}
        <section className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Text Content */}
            <div className="space-y-8 relative min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-blue-400 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    {SLIDES[currentSlide].badge}
                  </div>

                  <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
                    {SLIDES[currentSlide].title} <br />
                    <span className={`bg-gradient-to-r ${SLIDES[currentSlide].imageGradient} bg-clip-text text-transparent bg-white`}>
                      {SLIDES[currentSlide].subtitle}
                    </span>
                  </h1>

                  <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                    {SLIDES[currentSlide].description}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Link
                      href={SLIDES[currentSlide].ctaLink}
                      className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-blue-600 rounded-xl hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25 active:scale-95"
                    >
                      {SLIDES[currentSlide].cta}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      onClick={() => setIsVideoOpen(true)}
                      className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-gray-300 transition-all duration-200 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:text-white backdrop-blur-sm active:scale-95"
                    >
                      <Play className="mr-2 w-5 h-5 fill-current" /> Watch Demo
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slide Indicators */}
              <div className="flex gap-2 absolute bottom-0 left-0">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === idx ? "w-8 bg-blue-500" : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Visual / Abstract Graphic (Enhanced) */}
            <div className="relative h-[500px] w-full hidden lg:block perspective-1000">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                  animate={{ opacity: 1, scale: 1, rotateY: -5 }}
                  exit={{ opacity: 0, scale: 1.1, rotateY: -15 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-0"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Decorative Glow */}
                  <div className={`absolute -inset-4 rounded-[40px] bg-gradient-to-br ${SLIDES[currentSlide].imageGradient} opacity-30 blur-[60px]`} />

                  {/* Image Container */}
                  <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 mix-blend-overlay z-10" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={SLIDES[currentSlide].image}
                      alt={SLIDES[currentSlide].title}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Floating Elements (Optional decorative touches) */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -bottom-6 -left-6 p-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl z-20 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">System Status</div>
                      <div className="text-sm font-bold text-white">All Systems Operational</div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* --- Interactive Dashboard Preview Section --- */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Power at your fingertips</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Experience a dashboard designed for speed and clarity. Toggle views to see how we organize your data with real-time accuracy.
              </p>
            </div>

            {/* Dashboard Container */}
            <div className="rounded-2xl border border-white/10 bg-[#111] shadow-2xl overflow-hidden backdrop-blur-sm max-w-6xl mx-auto border-t border-t-white/10">
              {/* Fake Browser Bar */}
              <div className="h-10 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <div className="ml-4 w-64 h-6 rounded-md bg-black/40 border border-white/5 hidden sm:block" />
              </div>

              <div className="flex flex-col md:flex-row min-h-[600px]">
                {/* Mobile Nav */}
                <div className="md:hidden flex overflow-x-auto p-4 gap-2 border-b border-white/5 bg-white/[0.02]">
                  {[
                    { id: "overview", icon: LayoutDashboard, label: "Overview" },
                    { id: "products", icon: Package, label: "Products" },
                    { id: "customers", icon: Users, label: "Customers" },
                    { id: "invoices", icon: FileText, label: "Invoices" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeTab === item.id
                          ? "bg-blue-600 text-white"
                          : "text-gray-400 bg-white/5"
                        }`}
                    >
                      <item.icon size={16} />
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Desktop Sidebar */}
                <div className="w-64 border-r border-white/5 bg-white/[0.02] p-4 hidden md:flex flex-col gap-2">
                  {[
                    { id: "overview", icon: LayoutDashboard, label: "Overview" },
                    { id: "products", icon: Package, label: "Products" },
                    { id: "customers", icon: Users, label: "Customers" },
                    { id: "invoices", icon: FileText, label: "Invoices" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                    >
                      <item.icon size={18} />
                      {item.label}
                    </button>
                  ))}
                  <div className="mt-auto">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 w-full">
                      <Settings size={18} /> Settings
                    </button>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 bg-[#0a0a0a] p-6 md:p-8 overflow-y-auto custom-scrollbar">

                  {/* Content Header */}
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold capitalize">{activeTab}</h3>
                    <div className="flex gap-3">
                      <div className="hidden sm:block w-32 h-9 bg-white/5 rounded-lg border border-white/10" />
                      <div className="w-9 h-9 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20 flex items-center justify-center">
                        <Zap size={16} className="text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Mock Widgets based on Tab */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {renderTabContent()}
                    </motion.div>
                  </AnimatePresence>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Video Section --- */}
        <section className="py-24 bg-gradient-to-b from-transparent to-[#050505] relative overflow-hidden">
          {/* Decorative blurred blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">See it in Action</h2>
              <p className="text-gray-400 text-lg">Watch how our platform transforms your workflow.</p>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer bg-gray-900"
              onClick={() => setIsVideoOpen(true)}
            >
              {/* Replaced generic image with a more 'dashboard focused' one */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426')] bg-cover bg-center opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300 shadow-xl shadow-blue-500/20">
                  <Play className="w-10 h-10 fill-white ml-2 text-white" />
                </div>
              </div>
              <div className="absolute bottom-8 left-8 text-left">
                <div className="inline-block px-3 py-1 bg-blue-600 rounded text-xs font-bold text-white mb-2">PRODUCT DEMO</div>
                <h3 className="text-2xl font-bold text-white">System Walkthrough</h3>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Features Grid (Kept from features, refined) --- */}
        <section className="py-24 px-6 bg-white/[0.02] border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Lightning Fast", desc: "Built with Next.js for instant page loads.", color: "text-yellow-400", bg: "bg-yellow-400/10" },
                { icon: Shield, title: "Bank-Grade Security", desc: "Your data is encrypted and protected 24/7.", color: "text-emerald-400", bg: "bg-emerald-400/10" },
                { icon: BarChart, title: "Real-time Analytics", desc: "Track growth with live visual data points.", color: "text-blue-400", bg: "bg-blue-400/10" }
              ].map((feature, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111] border border-white/5 hover:border-white/10 transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`p-4 rounded-2xl w-fit ${feature.bg} ${feature.color} mb-6`}>
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* --- Video Modal --- */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              {/* Replaced Rickroll with a generic tech background video loop as placeholder */}
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1"
                title="Product Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
