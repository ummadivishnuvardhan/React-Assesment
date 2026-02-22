import React from 'react';
import { Users, DollarSign, MapPin, TrendingUp } from 'lucide-react';

const AnalyticsCards = ({ data }) => {
    if (!data || data.length === 0) return null;

    // Calculate metrics
    const totalEmployees = data.length;

    // Parse salaries correctly whether they are strings with $ or numbers
    const salaries = data.map(emp => {
        const rawSalary = emp.salary || 0;
        if (typeof rawSalary === 'string') {
            return parseFloat(rawSalary.replace(/[^0-9.]/g, '')) || 0;
        }
        return Number(rawSalary) || 0;
    });

    const averageSalary = salaries.reduce((a, b) => a + b, 0) / totalEmployees;
    const highestSalary = Math.max(...salaries);

    // Unique cities
    const uniqueCities = new Set(data.map(emp => emp.city).filter(Boolean)).size;

    const cards = [
        {
            title: 'Total Employees',
            value: totalEmployees,
            icon: Users,
            color: 'bg-blue-500',
            textColor: 'text-blue-600',
            bgColor: 'bg-blue-50'
        },
        {
            title: 'Average Salary',
            value: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(averageSalary),
            icon: DollarSign,
            color: 'bg-emerald-500',
            textColor: 'text-emerald-600',
            bgColor: 'bg-emerald-50'
        },
        {
            title: 'Total Cities',
            value: uniqueCities,
            icon: MapPin,
            color: 'bg-purple-500',
            textColor: 'text-purple-600',
            bgColor: 'bg-purple-50'
        },
        {
            title: 'Highest Salary',
            value: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(highestSalary),
            icon: TrendingUp,
            color: 'bg-amber-500',
            textColor: 'text-amber-600',
            bgColor: 'bg-amber-50'
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {cards.map((card, idx) => {
                const Icon = card.icon;
                return (
                    <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between transition-transform hover:scale-105">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.title}</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</p>
                        </div>
                        <div className={`w-12 h-12 rounded-full ${card.bgColor} dark:bg-gray-700 flex items-center justify-center`}>
                            <Icon size={24} className={card.textColor} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default AnalyticsCards;
