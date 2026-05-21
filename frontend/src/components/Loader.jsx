import React from 'react';

const Loader = ({ skeleton }) => {
    if (skeleton) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow animate-pulse w-full max-w-sm">
                <div className="bg-gray-300 dark:bg-gray-700 h-48 rounded-md mb-4 w-full"></div>
                <div className="bg-gray-300 dark:bg-gray-700 h-4 rounded w-3/4 mb-2"></div>
                <div className="bg-gray-300 dark:bg-gray-700 h-4 rounded w-1/2 mb-4"></div>
                <div className="flex justify-between items-center mt-6">
                    <div className="bg-gray-300 dark:bg-gray-700 h-6 rounded w-1/4"></div>
                    <div className="bg-gray-300 dark:bg-gray-700 h-10 rounded w-1/3"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amazon-orange"></div>
        </div>
    );
};

export default Loader;
