import React from 'react';

const Loader = ({ fullScreen = false }) => {
    const containerClasses = fullScreen
        ? "fixed inset-0 flex items-center justify-center bg-white/80 z-50"
        : "flex items-center justify-center p-4";

    return (
        <div className={containerClasses}>
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-200 border-t-blue-600"></div>
        </div>
    );
};

export default Loader;
