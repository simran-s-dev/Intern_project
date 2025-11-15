import React, { useState } from 'react';
import HealthForm from './HealthForm';

const HealthList = ({ records, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleUpdate = async (id, recordData) => {
    const success = await onUpdate(id, recordData);
    if (success) {
      setEditingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      await onDelete(id);
    }
  };

  const recordToEdit = records.find(r => r._id === editingId);

  if (records.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <p className="text-gray-500">No health records yet. Add your first record!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">All Health Records</h2>
      
      {editingId && recordToEdit && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <HealthForm
            initialData={recordToEdit}
            onSubmit={(data) => handleUpdate(editingId, data)}
            onCancel={() => setEditingId(null)}
          />
        </div>
      )}

      <div className="space-y-4">
        {records.map((record) => (
          <div key={record._id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {new Date(record.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </h3>
                  {record.mood && (
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      record.mood === 'excellent' ? 'bg-green-100 text-green-800' :
                      record.mood === 'good' ? 'bg-blue-100 text-blue-800' :
                      record.mood === 'okay' ? 'bg-yellow-100 text-yellow-800' :
                      record.mood === 'poor' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {record.mood}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {record.weight && (
                    <div>
                      <div className="text-sm text-gray-600">Weight</div>
                      <div className="text-lg font-semibold">{record.weight} kg</div>
                    </div>
                  )}
                  {record.heartRate && (
                    <div>
                      <div className="text-sm text-gray-600">Heart Rate</div>
                      <div className="text-lg font-semibold">{record.heartRate} bpm</div>
                    </div>
                  )}
                  {record.bloodPressure && (record.bloodPressure.systolic || record.bloodPressure.diastolic) && (
                    <div>
                      <div className="text-sm text-gray-600">Blood Pressure</div>
                      <div className="text-lg font-semibold">
                        {record.bloodPressure.systolic || '?'}/{record.bloodPressure.diastolic || '?'}
                      </div>
                    </div>
                  )}
                  {record.steps && (
                    <div>
                      <div className="text-sm text-gray-600">Steps</div>
                      <div className="text-lg font-semibold">{record.steps.toLocaleString()}</div>
                    </div>
                  )}
                  {record.calories && (
                    <div>
                      <div className="text-sm text-gray-600">Calories</div>
                      <div className="text-lg font-semibold">{record.calories}</div>
                    </div>
                  )}
                  {record.sleepHours && (
                    <div>
                      <div className="text-sm text-gray-600">Sleep</div>
                      <div className="text-lg font-semibold">{record.sleepHours} hrs</div>
                    </div>
                  )}
                </div>

                {record.notes && (
                  <div className="mt-4">
                    <div className="text-sm text-gray-600">Notes</div>
                    <div className="text-gray-800 mt-1">{record.notes}</div>
                  </div>
                )}
              </div>

              <div className="ml-4 flex space-x-2">
                <button
                  onClick={() => handleEdit(record._id)}
                  className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(record._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthList;

