import React from 'react';
import { Users, Building2, CheckCircle, Clock } from 'lucide-react';

const Dashboard = ({ totalSalesmen, totalPharmacies, todayVisits }) => {
    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Salesmen</p>
                            <p className="text-2xl font-bold text-gray-800">{totalSalesmen}</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                            <Users size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Pharmacies</p>
                            <p className="text-2xl font-bold text-gray-800">{totalPharmacies}</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-full text-green-600">
                            <Building2 size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Visits Today</p>
                            <p className="text-2xl font-bold text-gray-800">{todayVisits}</p>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-full text-purple-600">
                            <CheckCircle size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Pending Today</p>
                            <p className="text-2xl font-bold text-gray-800">{totalPharmacies - todayVisits}</p>
                        </div>
                        <div className="p-3 bg-orange-50 rounded-full text-orange-600">
                            <Clock size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
