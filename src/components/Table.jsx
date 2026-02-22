import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

const Table = ({ data, columns, onRowClick }) => {
    const [sortConfig, setSortConfig] = useState(null);

    const sortedData = useMemo(() => {
        let sortableItems = [...data];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                // Try treating as numbers first if applicable (e.g., salary)
                const numA = Number(aValue);
                const numB = Number(bValue);

                if (!isNaN(numA) && !isNaN(numB)) {
                    if (numA < numB) return sortConfig.direction === 'ascending' ? -1 : 1;
                    if (numA > numB) return sortConfig.direction === 'ascending' ? 1 : -1;
                    return 0;
                }

                // Fallback to string comparison
                const strA = String(aValue || '').toLowerCase();
                const strB = String(bValue || '').toLowerCase();
                if (strA < strB) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (strA > strB) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }
        return sortableItems;
    }, [data, sortConfig]);

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const handleKeyDown = (e, row) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onRowClick && onRowClick(row);
        }
    };

    if (!data || data.length === 0) {
        return <div className="p-8 text-center text-gray-500 bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-100 dark:border-gray-700">No data available</div>;
    }

    return (
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 dark:text-gray-300 uppercase bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.accessor}
                                onClick={() => col.sortable !== false && requestSort(col.accessor)}
                                className={`px-6 py-4 font-semibold tracking-wider ${col.sortable !== false ? 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800' : ''}`}
                            >
                                <div className="flex items-center gap-2">
                                    {col.label}
                                    {col.sortable !== false && (
                                        <span className="text-gray-400 dark:text-gray-500">
                                            {sortConfig?.key === col.accessor ? (
                                                sortConfig.direction === 'ascending' ? <ArrowUp size={14} className="text-blue-600 dark:text-blue-400" /> : <ArrowDown size={14} className="text-blue-600 dark:text-blue-400" />
                                            ) : (
                                                <ArrowUpDown size={14} />
                                            )}
                                        </span>
                                    )}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 text-gray-700 dark:text-gray-200">
                    {sortedData.map((row, idx) => (
                        <tr
                            key={row.id || idx}
                            onClick={() => onRowClick && onRowClick(row)}
                            onKeyDown={(e) => handleKeyDown(e, row)}
                            tabIndex={0}
                            className="bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 focus:outline-none focus:bg-blue-50 dark:focus:bg-blue-900/30 transition-colors cursor-pointer"
                        >
                            {columns.map((col) => (
                                <td key={`${col.accessor}-${idx}`} className="px-6 py-4 whitespace-nowrap border-transparent">
                                    {row[col.accessor] === null || row[col.accessor] === undefined ? '-' : row[col.accessor]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
