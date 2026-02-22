import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const ChartPage = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate();
    const { getUser } = useAuth(); // For context, though not strictly required here

    useEffect(() => {
        const storedData = localStorage.getItem('dashboard_data');
        if (storedData) {
            setData(JSON.parse(storedData));
        } else {
            navigate('/list');
        }
    }, [navigate]);

    // Bar Chart Data (Top 10)
    const barChartData = useMemo(() => {
        if (!data || data.length === 0) return null;

        const top10 = data.slice(0, 10);
        const employeeNames = top10.map(emp => emp.name || emp.employee_name || 'Unknown');

        const salaries = top10.map(emp => {
            const rawSalary = emp.salary || 0;
            if (typeof rawSalary === 'string') {
                return parseFloat(rawSalary.replace(/[^0-9.]/g, '')) || 0;
            }
            return Number(rawSalary) || 0;
        });

        return {
            labels: employeeNames,
            datasets: [
                {
                    label: 'Employee Salary',
                    data: salaries,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)', // Tailwind Blue-500
                    borderColor: 'rgb(37, 99, 235)', // Tailwind Blue-600
                    borderWidth: 2,
                    borderRadius: 8,
                    hoverBackgroundColor: 'rgba(37, 99, 235, 1)',
                },
            ],
        };
    }, [data]);

    // Doughnut Chart Data (Salary Distribution)
    const doughnutChartData = useMemo(() => {
        if (!data || data.length === 0) return null;

        let under30k = 0;
        let between30kAnd60k = 0;
        let over60k = 0;

        data.forEach(emp => {
            const rawSalary = emp.salary || 0;
            const salary = typeof rawSalary === 'string'
                ? (parseFloat(rawSalary.replace(/[^0-9.]/g, '')) || 0)
                : (Number(rawSalary) || 0);

            if (salary < 30000) under30k++;
            else if (salary >= 30000 && salary <= 60000) between30kAnd60k++;
            else over60k++;
        });

        return {
            labels: ['< $30k', '$30k - $60k', '> $60k'],
            datasets: [
                {
                    label: 'Number of Employees',
                    data: [under30k, between30kAnd60k, over60k],
                    backgroundColor: [
                        'rgba(248, 113, 113, 0.8)', // Red-400
                        'rgba(250, 204, 21, 0.8)',  // Yellow-400
                        'rgba(74, 222, 128, 0.8)',  // Green-400
                    ],
                    borderColor: [
                        'rgb(239, 68, 68)',   // Red-500
                        'rgb(234, 179, 8)',   // Yellow-500
                        'rgb(34, 197, 94)',   // Green-500
                    ],
                    borderWidth: 2,
                    hoverOffset: 4
                },
            ],
        };
    }, [data]);

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: { family: 'Inter, sans-serif', weight: '500' },
                    color: document.documentElement.classList.contains('dark') ? '#9CA3AF' : '#4B5563'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleFont: { size: 14, family: 'Inter, sans-serif' },
                bodyFont: { size: 14, family: 'Inter, sans-serif' },
                padding: 12,
                cornerRadius: 8,
            }
        },
    };

    const barOptions = {
        ...commonOptions,
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: document.documentElement.classList.contains('dark') ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 1)' },
                ticks: {
                    font: { family: 'Inter, sans-serif' },
                    color: document.documentElement.classList.contains('dark') ? '#9CA3AF' : '#6B7280',
                    callback: function (value) { return '$' + value.toLocaleString(); }
                }
            },
            x: {
                grid: { display: false },
                ticks: {
                    font: { family: 'Inter, sans-serif' },
                    color: document.documentElement.classList.contains('dark') ? '#9CA3AF' : '#6B7280',
                }
            }
        },
        plugins: {
            ...commonOptions.plugins,
            tooltip: {
                ...commonOptions.plugins.tooltip,
                callbacks: {
                    label: function (context) {
                        let label = context.dataset.label || '';
                        if (label) label += ': ';
                        if (context.parsed.y !== null) {
                            label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                        }
                        return label;
                    }
                }
            }
        }
    };

    if (!barChartData || !doughnutChartData) return null;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-200 pb-12">
            <Navbar title="Salary Analytics" />

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col space-y-6">
                <button
                    onClick={() => navigate('/list')}
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors font-medium w-max"
                >
                    <ArrowLeft size={20} />
                    Back to Directory
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Bar Chart Section */}
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Top 10 Salaries Overview</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Comparing compensation for the top 10 listed employees.</p>
                        </div>
                        <div className="relative flex-1 min-h-[350px] w-full">
                            <Bar options={barOptions} data={barChartData} />
                        </div>
                    </div>

                    {/* Doughnut Chart Section */}
                    <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Organization Distribution</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Employee spread across salary brackets.</p>
                        </div>
                        <div className="relative flex-1 min-h-[300px] w-full flex items-center justify-center">
                            <Doughnut options={commonOptions} data={doughnutChartData} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ChartPage;
