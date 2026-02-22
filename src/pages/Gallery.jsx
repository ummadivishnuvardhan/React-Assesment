import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, Trash2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';

const Gallery = () => {
    const [photos, setPhotos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const loadPhotos = () => {
            const gallery = JSON.parse(localStorage.getItem('photo_gallery') || '[]');
            setPhotos(gallery);
        };
        loadPhotos();
    }, []);

    const handleDelete = (id) => {
        const updated = photos.filter(p => p.id !== id);
        setPhotos(updated);
        localStorage.setItem('photo_gallery', JSON.stringify(updated));
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col pb-12">
            <Navbar title="My Captures" />

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <button
                    onClick={() => navigate('/list')}
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors font-medium w-max"
                >
                    <ArrowLeft size={20} />
                    Back to Directory
                </button>

                <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 min-h-[500px]">
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-100 dark:border-gray-700 pb-4">
                        <ImageIcon size={28} className="text-blue-600 dark:text-blue-400" />
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Photo Gallery</h2>
                    </div>

                    {photos.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-16 text-gray-400 dark:text-gray-500 text-center">
                            <ImageIcon size={64} className="mb-4 opacity-50" />
                            <h3 className="text-xl font-medium text-gray-900 dark:text-gray-200">No Captures Yet</h3>
                            <p className="mt-2 text-sm max-w-md">Photos taken from employee details pages will appear here.</p>
                            <Button onClick={() => navigate('/list')} className="mt-6">
                                Go to Directory
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {photos.map(photo => (
                                <div key={photo.id} className="group rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all relative bg-gray-100 dark:bg-gray-900">
                                    <div className="aspect-[4/3] w-full relative">
                                        <img
                                            src={photo.src}
                                            alt={`Capture of ${photo.employeeName}`}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                        <button
                                            onClick={() => handleDelete(photo.id)}
                                            className="absolute top-2 right-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                            title="Delete Photo"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-gray-800">
                                        <p className="font-semibold text-gray-900 dark:text-white truncate" title={photo.employeeName}>
                                            {photo.employeeName}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            {new Date(photo.timestamp).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Gallery;
