import React, { useState } from 'react';
import { LayoutDashboard, Map, ChevronRight, User, PlusCircle } from 'lucide-react';
import Dashboard from './components/Dashboard';
import VisitTracker from './components/VisitTracker';
import PharmacyRegistration from './components/PharmacyRegistration';
import { salesmen } from './data/mockData';
import { useVisits } from './hooks/useVisits';
import { usePharmacies } from './hooks/usePharmacies';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedSalesman, setSelectedSalesman] = useState(null);
  const { visits, addVisit } = useVisits();
  const { pharmacies, addPharmacy, updatePharmacyLocation } = usePharmacies();

  const handleVisit = (pharmacyId, status, note) => {
    addVisit({
      pharmacyId,
      salesmanId: selectedSalesman.id,
      date: new Date().toISOString().split('T')[0],
      status,
      note
    });
  };

  const handleRegisterPharmacy = (newPharmacy) => {
    addPharmacy(newPharmacy);
    setActiveTab('tracking'); // Switch to tracking view to see the new pharmacy
  };

  const handleUpdateLocation = (pharmacyId, lat, lng) => {
    updatePharmacyLocation(pharmacyId, lat, lng);
  };


  const todayVisits = visits.filter(v =>
    v.date === new Date().toISOString().split('T')[0]
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              AR
            </div>
            <h1 className="text-xl font-bold text-gray-800">Al Razi Medical</h1>
          </div>

          <nav className="flex gap-1">
            <button
              onClick={() => { setActiveTab('dashboard'); setSelectedSalesman(null); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'dashboard'
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('tracking')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'tracking'
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <Map size={18} />
              Tracking
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'register'
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <PlusCircle size={18} />
              Register
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            totalSalesmen={salesmen.length}
            totalPharmacies={pharmacies.length}
            todayVisits={todayVisits}
          />
        )}

        {activeTab === 'register' && (
          <PharmacyRegistration
            salesmen={salesmen}
            onRegister={handleRegisterPharmacy}
          />
        )}

        {activeTab === 'tracking' && !selectedSalesman && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Select Salesman</h2>
              <div className="grid gap-3">
                {salesmen.map(salesman => (
                  <button
                    key={salesman.id}
                    onClick={() => setSelectedSalesman(salesman)}
                    className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 group-hover:bg-blue-200 group-hover:text-blue-700">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{salesman.name}</p>
                        <p className="text-sm text-gray-500">{salesman.area}</p>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-400 group-hover:text-blue-500" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tracking' && selectedSalesman && (
          <div>
            <button
              onClick={() => setSelectedSalesman(null)}
              className="mb-4 text-sm text-gray-500 hover:text-gray-800 flex items-center gap-1"
            >
              ← Back to Salesmen
            </button>
            <VisitTracker
              salesman={selectedSalesman}
              pharmacies={pharmacies.filter(p => p.salesmanId === selectedSalesman.id)}
              visits={visits}
              onVisit={handleVisit}
              onUpdateLocation={handleUpdateLocation}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
