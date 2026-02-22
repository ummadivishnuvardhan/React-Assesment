import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, Moon, Sun, Activity, X, ShieldAlert } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';
import { useActivity } from '../context/ActivityContext';
import { formatDistanceToNow } from 'date-fns';

const Navbar = ({ title }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, getUser } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const { activities, logActivity } = useActivity();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const user = getUser();
    const isAdmin = user.role === 'admin';
    const initals = user.username ? user.username.substring(0, 2).toUpperCase() : 'US';

    // Parse last login string
    let lastLoginDisplay = 'Just now';
    if (user.lastLogin) {
        try {
            lastLoginDisplay = formatDistanceToNow(new Date(user.lastLogin), { addSuffix: true });
            // eslint-disable-next-line no-unused-vars
        } catch (e) { /* ignore */ }
    }

    const handleLogout = () => {
        logActivity('Logout', 'User manually ended session.');
        logout();
    };

    return (
        <>
            <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between sm:h-16 items-center py-2 sm:py-0 gap-4 sm:gap-0">

                        {/* Title and Admin Badge */}
                        <div className="flex items-center gap-3">
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white truncate">{title}</h1>
                            {isAdmin && (
                                <span className="inline-flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-400 text-xs px-2.5 py-0.5 rounded-full font-bold border border-yellow-200 dark:border-yellow-800">
                                    👑 Admin
                                </span>
                            )}
                        </div>

                        {/* Global Actions Context */}
                        <div className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center">

                            {/* User Context */}
                            <div className="flex items-center gap-3 hidden md:flex border-r border-gray-200 dark:border-gray-700 pr-4 mr-2">
                                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 font-bold flex items-center justify-center text-sm">
                                    {initals}
                                </div>
                                <div className="text-sm">
                                    <div className="font-semibold text-gray-900 dark:text-white leading-none">{user.username}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Logged in {lastLoginDisplay}</div>
                                </div>
                            </div>

                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="p-2 text-gray-500 hover:text-amber-500 dark:text-gray-400 dark:hover:text-blue-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                                title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
                            >
                                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                            </button>

                            {/* Timeline Toggle */}
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition relative"
                                title="Activity Timeline"
                            >
                                <Activity size={20} />
                                {activities.length > 0 && (
                                    <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
                                )}
                            </button>

                            {/* Logout */}
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                                title="Logout"
                            >
                                <LogOut size={20} />
                                <span className="hidden sm:inline font-medium">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Activity Sidebar */}
            <div className={`fixed inset-y-0 right-0 max-w-sm w-full bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} border-l border-gray-200 dark:border-gray-700 flex flex-col`}>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                    <h2 className="font-bold text-lg flex items-center gap-2 text-gray-900 dark:text-white">
                        <Activity size={20} />
                        Session Activity
                    </h2>
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {activities.length === 0 ? (
                        <div className="text-center text-gray-500 dark:text-gray-400 mt-10">
                            <ShieldAlert size={40} className="mx-auto mb-3 opacity-20" />
                            <p>No activity recorded yet.</p>
                        </div>
                    ) : (
                        <div className="relative border-l-2 border-indigo-100 dark:border-indigo-900 ml-3 space-y-6 pb-4">
                            {activities.map((act) => (
                                <div key={act.id} className="relative pl-6">
                                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-indigo-500 rounded-full ring-4 ring-white dark:ring-gray-800" />
                                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 shadow-sm border border-gray-100 dark:border-gray-600">
                                        <p className="font-semibold text-sm text-gray-900 dark:text-white">{act.action}</p>
                                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{act.details}</p>
                                        <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-2 font-mono">
                                            {new Date(act.timestamp).toLocaleTimeString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Navbar;
