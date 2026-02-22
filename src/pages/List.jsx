import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Map, Search, AlertCircle, RefreshCw } from 'lucide-react';
import { useFetchData } from '../hooks/useFetchData';
import { useActivity } from '../context/ActivityContext';
import Navbar from '../components/Navbar';
import Table from '../components/Table';
import Loader from '../components/Loader';
import Input from '../components/Input';
import Button from '../components/Button';
import AnalyticsCards from '../components/AnalyticsCards';
import ExportMenu from '../components/ExportMenu';

// Generic vector illustration for empty state
const EmptyIllustration = () => (
    <svg className="w-48 h-48 mx-auto mb-6 opacity-80" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="40" width="140" height="120" rx="12" fill="#E5E7EB" className="dark:fill-gray-800" />
        <path d="M50 70H110" stroke="#9CA3AF" strokeWidth="8" strokeLinecap="round" className="dark:stroke-gray-600" />
        <path d="M50 100H150" stroke="#9CA3AF" strokeWidth="8" strokeLinecap="round" className="dark:stroke-gray-600" />
        <path d="M50 130H120" stroke="#9CA3AF" strokeWidth="8" strokeLinecap="round" className="dark:stroke-gray-600" />
        <circle cx="140" cy="70" r="15" fill="#3B82F6" />
        <path d="M120 160L145 135L170 160" stroke="#3B82F6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const List = () => {
    const { data, loading, error, refetch } = useFetchData('test', '123456');
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const { logActivity } = useActivity();

    useEffect(() => {
        logActivity('Directory Viewed', 'User opened the main employee dashboard directory.');
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Extract dynamic columns from first item
    const columns = useMemo(() => {
        if (!data || data.length === 0) return [];
        const firstItem = data[0];

        return Object.keys(firstItem).map(key => ({
            label: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
            accessor: key,
            sortable: true
        }));
    }, [data]);

    const filteredData = useMemo(() => {
        if (!searchTerm.trim()) return data;

        const term = searchTerm.toLowerCase();
        return data.filter(item => {
            const nameMatch = item.name?.toLowerCase().includes(term);
            const cityMatch = item.city?.toLowerCase().includes(term);
            const employeenameMatch = item.employee_name?.toLowerCase().includes(term);
            const titleMatch = item.job_title?.toLowerCase().includes(term);
            return nameMatch || cityMatch || employeenameMatch || titleMatch;
        });
    }, [data, searchTerm]);

    const handleRowClick = (row) => {
        localStorage.setItem('selected_employee', JSON.stringify(row));
        navigate(`/details/${row.id || Math.random().toString(36).substr(2, 9)}`);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
                <Navbar title="Dashboard Directory" />
                <Loader fullScreen={false} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
                <Navbar title="Dashboard Directory" />
                <div className="p-8 max-w-4xl mx-auto w-full mt-10">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 text-center">
                        <div className="mx-auto w-20 h-20 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-6">
                            <AlertCircle size={40} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Connection Error</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">{error}</p>
                        <Button onClick={refetch} className="mx-auto flex items-center justify-center gap-2">
                            <RefreshCw size={18} /> Retry Connection
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors pb-12">
            <Navbar title="Employee Directory" />

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">

                {/* Embedded Analytics Widgets */}
                <AnalyticsCards data={data} />

                {/* Header Actions */}
                <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="relative w-full lg:w-96">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="text-gray-400" size={18} />
                        </div>
                        <Input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by name, city or title..."
                            className="w-full !m-0"
                            style={{ paddingLeft: '2.5rem' }}
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <ExportMenu data={filteredData} />
                        <div className="h-8 w-px bg-gray-300 dark:bg-gray-600 hidden lg:block mx-1"></div>
                        <Button
                            variant="secondary"
                            onClick={() => {
                                localStorage.setItem('dashboard_data', JSON.stringify(data));
                                navigate('/chart');
                            }}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 whitespace-nowrap bg-indigo-50 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-800 border-none sm:border sm:border-indigo-200 dark:sm:border-indigo-800"
                        >
                            <BarChart3 size={18} />
                            <span>Charts</span>
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => {
                                localStorage.setItem('dashboard_data', JSON.stringify(data));
                                navigate('/map');
                            }}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 whitespace-nowrap bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-800 border-none sm:border sm:border-emerald-200 dark:sm:border-emerald-800"
                        >
                            <Map size={18} />
                            <span>Maps</span>
                        </Button>
                    </div>
                </div>

                {/* Results Count */}
                <div className="px-1 text-sm text-gray-500 dark:text-gray-400 font-medium">
                    Showing {filteredData.length} entries {searchTerm && `for "${searchTerm}"`}
                </div>

                {/* Data Grid */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    {filteredData.length > 0 ? (
                        <Table
                            data={filteredData}
                            columns={columns}
                            onRowClick={handleRowClick}
                        />
                    ) : (
                        <div className="p-16 text-center text-gray-500 dark:text-gray-400 flex flex-col items-center">
                            <EmptyIllustration />
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Match Found</h3>
                            <p>We couldn't find any employees matching your search criteria.</p>
                            <Button
                                variant="outline"
                                onClick={() => setSearchTerm('')}
                                className="mt-6"
                            >
                                Clear Search Filters
                            </Button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default List;
