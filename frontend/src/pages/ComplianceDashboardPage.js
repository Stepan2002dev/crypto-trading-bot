import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import KycProcess from '../components/KycProcess';
import AuditLogViewer from '../components/AuditLogViewer';

const ComplianceDashboardPage = () => {
    const [activeTab, setActiveTab] = useState('KycProcess');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'KycProcess':
                return <KycProcess />;
            case 'AuditLogViewer':
                return <AuditLogViewer />;
            default:
                return <KycProcess />;
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 w-64 bg-gray-800 text-white p-4 transition-transform transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
                <div className="flex items-center justify-between md:hidden">
                    <h2 className="text-2xl font-bold">Compliance Dashboard</h2>
                    <button onClick={toggleSidebar} className="text-white focus:outline-none">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <ul className="mt-10 space-y-2">
                    <li
                        className={`hover:bg-gray-700 p-2 rounded cursor-pointer ${activeTab === 'KycProcess' ? 'bg-gray-700' : ''}`}
                        onClick={() => { setActiveTab('KycProcess'); setIsSidebarOpen(false); }}
                    >
                        KYC Process
                    </li>
                    <li
                        className={`hover:bg-gray-700 p-2 rounded cursor-pointer ${activeTab === 'AuditLogViewer' ? 'bg-gray-700' : ''}`}
                        onClick={() => { setActiveTab('AuditLogViewer'); setIsSidebarOpen(false); }}
                    >
                        Audit Log Viewer
                    </li>
                </ul>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8 md:ml-64">
                <div className="md:hidden flex justify-between items-center mb-4">
                    <h1 className="text-3xl font-bold">Compliance Dashboard</h1>
                    <button onClick={toggleSidebar} className="text-gray-700 focus:outline-none">
                        <Bars3Icon className="w-6 h-6" />
                    </button>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-2xl font-semibold mb-4">{activeTab === 'KycProcess' ? 'KYC Process' : 'Audit Log Viewer'}</h2>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default ComplianceDashboardPage;
