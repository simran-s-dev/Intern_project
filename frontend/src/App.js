import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import HealthForm from './components/HealthForm';
import HealthList from './components/HealthList';
import Stats from './components/Stats';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [healthRecords, setHealthRecords] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    fetchHealthData();
    fetchStats();
  }, []);

  const fetchHealthData = async () => {
    try {
      const response = await axios.get(`${API_URL}/health`);
      setHealthRecords(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching health data:', error);
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/health/stats/summary`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleAddRecord = async (recordData) => {
    try {
      const response = await axios.post(`${API_URL}/health`, recordData);
      setHealthRecords([response.data, ...healthRecords]);
      fetchStats();
      return true;
    } catch (error) {
      console.error('Error adding record:', error);
      return false;
    }
  };

  const handleUpdateRecord = async (id, recordData) => {
    try {
      const response = await axios.put(`${API_URL}/health/${id}`, recordData);
      setHealthRecords(healthRecords.map(record => 
        record._id === id ? response.data : record
      ));
      fetchStats();
      return true;
    } catch (error) {
      console.error('Error updating record:', error);
      return false;
    }
  };

  const handleDeleteRecord = async (id) => {
    try {
      await axios.delete(`${API_URL}/health/${id}`);
      setHealthRecords(healthRecords.filter(record => record._id !== id));
      fetchStats();
      return true;
    } catch (error) {
      console.error('Error deleting record:', error);
      return false;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-indigo-600">🏥 Smart Health Tracker</h1>
        </div>
      </header>

      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'dashboard'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'add'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              Add Record
            </button>
            <button
              onClick={() => setActiveTab('records')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'records'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              All Records
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'stats'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              Statistics
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard 
            records={healthRecords} 
            stats={stats}
            onRefresh={fetchHealthData}
          />
        )}
        {activeTab === 'add' && (
          <HealthForm onSubmit={handleAddRecord} />
        )}
        {activeTab === 'records' && (
          <HealthList 
            records={healthRecords}
            onUpdate={handleUpdateRecord}
            onDelete={handleDeleteRecord}
          />
        )}
        {activeTab === 'stats' && (
          <Stats stats={stats} records={healthRecords} />
        )}
      </main>
    </div>
  );
}

export default App;

