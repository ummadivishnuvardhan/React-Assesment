import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { ArrowLeft, Camera, ImageIcon, RefreshCcw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import { useCamera } from '../hooks/useCamera';
import { useAuth } from '../hooks/useAuth';
import { useActivity } from '../context/ActivityContext';

const Details = () => {
    const [employee, setEmployee] = useState(null);
    const [showCamera, setShowCamera] = useState(false);

    // Extracted custom hooks
    const { webcamRef, isFrontCamera, toggleCamera, captureWithWatermark } = useCamera();
    const { getUser } = useAuth();
    const { logActivity } = useActivity();
    const navigate = useNavigate();

    useEffect(() => {
        // Load data from localStorage (persists on refresh)
        const storedData = localStorage.getItem('selected_employee');
        if (storedData) {
            setEmployee(JSON.parse(storedData));
        } else {
            navigate('/list');
        }
    }, [navigate]);

    const handleCapture = useCallback(async () => {
        const user = getUser();
        const watermarkedImageSrc = await captureWithWatermark(user.username || 'System User');

        if (watermarkedImageSrc) {
            // Save to temporary storage for next page
            localStorage.setItem('captured_photo', watermarkedImageSrc);

            // Also save to a gallery array feature
            const existingGallery = JSON.parse(localStorage.getItem('photo_gallery') || '[]');
            const newCapture = {
                id: Date.now(),
                src: watermarkedImageSrc,
                employeeId: employee.id || Math.random().toString(36).substr(2, 9),
                employeeName: employee.name || employee.employee_name || 'Unknown',
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('photo_gallery', JSON.stringify([newCapture, ...existingGallery]));

            logActivity('Photo Captured', `Watermarked photo captured for ${employee.name || 'employee'}.`);
            navigate('/photo');
        }
    }, [captureWithWatermark, getUser, employee, navigate, logActivity]);

    if (!employee) return null;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col">
            <Navbar title="Employee Details" />

            <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8">
                <button
                    onClick={() => navigate('/list')}
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors font-medium w-max"
                >
                    <ArrowLeft size={20} />
                    Back to Directory
                </button>

                {/* Profile Header Card */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-10 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                        <h2 className="text-3xl font-bold relative z-10">{employee.name || employee.employee_name || 'Employee Profile'}</h2>
                        <p className="text-blue-100 text-lg mt-2 relative z-10">{employee.job_title || employee.designation}</p>
                    </div>

                    <div className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                            {Object.entries(employee).map(([key, value]) => {
                                // Skip deeply nested objects or massive arrays for display
                                if (typeof value === 'object' && value !== null) return null;

                                return (
                                    <div key={key} className="border-b border-gray-100 dark:border-gray-700 pb-4">
                                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mb-1">
                                            {key.replace(/_/g, ' ')}
                                        </p>
                                        <p className="text-lg text-gray-900 dark:text-gray-100 font-semibold break-words">
                                            {value === '' || value === null ? 'N/A' : String(value)}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Camera Section */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <ImageIcon size={24} className="text-blue-600 dark:text-blue-400" />
                                ID Photo Verification
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">Capture a watermarked image.</p>
                        </div>

                        {!showCamera && (
                            <Button
                                onClick={() => setShowCamera(true)}
                                className="flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto"
                            >
                                <Camera size={20} />
                                Open Camera
                            </Button>
                        )}
                    </div>

                    {showCamera && (
                        <div className="rounded-xl overflow-hidden bg-black border-4 border-gray-800 shadow-xl relative">
                            {/* Overlay UI elements over the camera feed */}
                            <div className="absolute top-4 right-4 z-10">
                                <button
                                    onClick={toggleCamera}
                                    title="Flip Camera"
                                    className="bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur transition-all"
                                >
                                    <RefreshCcw size={20} />
                                </button>
                            </div>

                            <Webcam
                                audio={false}
                                ref={webcamRef}
                                screenshotFormat="image/jpeg"
                                videoConstraints={{ facingMode: isFrontCamera ? "user" : "environment" }}
                                mirrored={isFrontCamera} // Mirror UI preview if front camera
                                className="w-full h-auto max-h-[500px] object-cover"
                            />

                            <div className="p-4 bg-gray-900 dark:bg-gray-950 flex justify-center gap-4">
                                <Button
                                    variant="secondary"
                                    onClick={() => setShowCamera(false)}
                                    className="bg-gray-700 text-white hover:bg-gray-600 border-none"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleCapture}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                                >
                                    Capture Photo
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Details;
