import React, { useState } from "react";
import { FaPlus, FaClipboardList, FaUser, FaSignOutAlt, FaBars, FaTachometerAlt, FaSearch, FaTimes } from "react-icons/fa";
import { NavLink, Outlet } from 'react-router-dom';

const AdminRoot = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        { name: "Add Session", icon: FaPlus, link: 'add-session' },
        { name: "All Sessions", icon: FaClipboardList, link: 'admin/all-session' },
        { name: "All Speakers", icon: FaUser, link: 'all-speakers' },
        { name: "Logout", icon: FaSignOutAlt, link: 'logout' },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Backdrop for mobile when sidebar is open */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={() => setMobileOpen(false)}
                    aria-hidden
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:translate-x-0 flex flex-col bg-linear-to-b from-slate-900 to-slate-800 text-white shadow-lg ${collapsed ? 'w-20' : 'w-64'}`}
            >
                {/* Brand / Controls */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 rounded-md p-2">
                            <FaTachometerAlt />
                        </div>
                        {!collapsed && <span className="font-semibold text-lg">Admin Panel</span>}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            className="p-2 rounded hover:bg-white/10 md:hidden"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Close sidebar"
                        >
                            <FaTimes />
                        </button>

                        <button
                            className="p-2 rounded hover:bg-white/10 hidden md:inline-flex"
                            onClick={() => setCollapsed(!collapsed)}
                            aria-label="Toggle collapse"
                        >
                            <FaBars />
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto mt-3 px-2">
                    {navItems.map((item) => (
                        <NavLink to={`${item.link || '#'}`} key={item.name} className="block">
                            {({ isActive }) => {
                                const Icon = item.icon;
                                return (
                                    <div className={`relative flex items-center gap-4 p-3 text-sm rounded-lg transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-slate-200 hover:bg-white/5 hover:text-white'}`}>
                                        {isActive && <span className="absolute left-0 top-0 h-full w-1 bg-indigo-400 rounded-tr-md rounded-br-md" />}

                                        <span className={`text-xl shrink-0 ${isActive ? 'text-indigo-300' : 'text-slate-200'}`}>
                                            <Icon className="fill-current" />
                                        </span>

                                        {!collapsed && <span className="truncate font-medium">{item.name}</span>}
                                    </div>
                                );
                            }}
                        </NavLink>
                    ))}

                    <div className="mt-6 px-2">
                        {!collapsed && <div className="text-xs text-slate-300">Signed in as</div>}
                        <div className="flex items-center gap-3 mt-2">
                            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">A</div>
                            {!collapsed && <div className="text-sm">Admin User</div>}
                        </div>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 overflow-y-auto">
                <header className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <button
                            className="p-2 rounded-md hover:bg-slate-100 md:hidden"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open sidebar"
                        >
                            <FaBars />
                        </button>

                        <div>
                            <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
                            <p className="text-sm text-slate-500">Welcome back — here's a quick overview.</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <input
                                className="pl-10 pr-4 py-2 rounded-md border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-300"
                                placeholder="Search sessions, speakers..."
                            />
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        </div>
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700">New</button>
                    </div>
                </header>

                {/* Summary Cards */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="text-sm text-slate-500">Total Sessions</div>
                        <div className="text-2xl font-bold mt-2">24</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="text-sm text-slate-500">Speakers</div>
                        <div className="text-2xl font-bold mt-2">12</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="text-sm text-slate-500">Registrations</div>
                        <div className="text-2xl font-bold mt-2">1.2k</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow">
                        <div className="text-sm text-slate-500">Pending</div>
                        <div className="text-2xl font-bold mt-2">3</div>
                    </div>
                </section>

                {/* Outlet for nested routes */}
                <section className="bg-white rounded-lg p-6 shadow min-h-[300px]">
                    <Outlet />
                </section>
            </main>
        </div>
    );
};

export default AdminRoot;
