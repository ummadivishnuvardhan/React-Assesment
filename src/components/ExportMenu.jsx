import React, { useState } from 'react';
import Papa from 'papaparse';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Download, FileText, FileSpreadsheet, ChevronDown } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useActivity } from '../context/ActivityContext';

const ExportMenu = ({ data }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { getUser } = useAuth();
    const { logActivity } = useActivity();

    const user = getUser();
    if (user.role !== 'admin') return null; // Only render for admins

    const exportCSV = () => {
        if (!data || !data.length) return;
        const csv = Papa.unparse(data);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `employee_export_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        logActivity('Export', 'Admin exported directory to CSV');
        setIsOpen(false);
    };

    const exportPDF = () => {
        if (!data || !data.length) return;
        const doc = new jsPDF();

        // Dynamic generic columns based on first row keys
        const firstItem = data[0] || {};
        const columns = Object.keys(firstItem).map(key => ({
            header: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
            dataKey: key
        }));

        const rows = data.map(item => {
            const row = {};
            columns.forEach(col => {
                row[col.dataKey] = String(item[col.dataKey] || '');
            });
            return row;
        });

        doc.text("Employee Directory Export", 14, 15);

        doc.autoTable({
            head: [columns.map(c => c.header)],
            body: rows.map(row => columns.map(c => row[c.dataKey])),
            startY: 20,
            styles: { fontSize: 8 },
            headStyles: { fillColor: [59, 130, 246] }
        });

        doc.save(`employee_export_${new Date().toISOString().split('T')[0]}.pdf`);

        logActivity('Export', 'Admin exported directory to PDF');
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors shadow-md text-sm font-medium"
            >
                <Download size={16} />
                <span>Export Data</span>
                <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 z-20 py-2 animate-in fade-in zoom-in duration-150">
                        <button
                            onClick={exportCSV}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
                        >
                            <FileSpreadsheet size={16} className="text-green-600 dark:text-green-400" />
                            Download as CSV
                        </button>
                        <button
                            onClick={exportPDF}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
                        >
                            <FileText size={16} className="text-red-600 dark:text-red-400" />
                            Download as PDF
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default ExportMenu;
