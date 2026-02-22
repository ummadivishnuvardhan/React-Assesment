import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, RefreshCw, Layers } from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import { useActivity } from '../context/ActivityContext';

const PhotoResult = () => {
    const [photoSrc, setPhotoSrc] = useState(null);
    const [employeeId, setEmployeeId] = useState('');
    const navigate = useNavigate();
    const { logActivity } = useActivity();

    useEffect(() => {
        const storedPhoto = localStorage.getItem('captured_photo');
        const storedEmployee = localStorage.getItem('selected_employee');

        if (storedPhoto) {
            setPhotoSrc(storedPhoto);
        } else {
            navigate('/list');
        }

        if (storedEmployee) {
            try {
                const emp = JSON.parse(storedEmployee);
                setEmployeeId(emp.id || '');
            } catch (e) {
                // Ignore
            }
        }
    }, [navigate]);

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = photoSrc;
        link.download = `employee_photo_${employeeId || Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        logActivity('Download', 'User downloaded a captured verification photo.');
    };

    const handleRetake = () => {
        localStorage.removeItem('captured_photo');
        if (employeeId) {
            navigate(`/details/${employeeId}`);
        } else {
            navigate('/list');
        }
    };

    if (!photoSrc) return null;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col pb-12">
            <Navbar title="Verified ID Photo" />

            <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-8">
                    <button
                        onClick={() => navigate('/list')}
                        className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors font-medium"
                    >
                        <ArrowLeft size={20} />
                        Back to Directory
                    </button>

                    <button
                        onClick={() => navigate('/gallery')}
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm"
                    >
                        <Layers size={18} />
                        View Gallery
                    </button>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 w-full">
                    <div className="rounded-2xl overflow-hidden shadow-inner border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-950 relative">
                        <img
                            src={photoSrc}
                            alt="Captured verification photo"
                            className="w-full h-auto object-contain max-h-[60vh]"
                        />
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            variant="outline"
                            onClick={handleRetake}
                            className="flex items-center justify-center gap-2 py-3 px-6 w-full sm:w-auto dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            <RefreshCw size={18} />
                            Retake Photo
                        </Button>
                        <Button
                            onClick={handleDownload}
                            className="flex items-center justify-center gap-2 py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto shadow-md"
                        >
                            <Download size={18} />
                            Download Image
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PhotoResult;
