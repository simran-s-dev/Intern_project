import React from 'react';

const Stats = ({ stats, records }) => {
  if (!stats) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <p className="text-gray-500">Loading statistics...</p>
      </div>
    );
  }

  // Calculate additional stats
  const weightRecords = records.filter(r => r.weight);
  const weightTrend = weightRecords.length >= 2 
    ? (weightRecords[0].weight - weightRecords[weightRecords.length - 1].weight).toFixed(1)
    : null;

  const heartRateRecords = records.filter(r => r.heartRate);
  const avgHeartRate = heartRateRecords.length > 0
    ? Math.round(heartRateRecords.reduce((sum, r) => sum + r.heartRate, 0) / heartRateRecords.length)
    : null;

  const sleepRecords = records.filter(r => r.sleepHours);
  const avgSleep = sleepRecords.length > 0
    ? (sleepRecords.reduce((sum, r) => sum + r.sleepHours, 0) / sleepRecords.length).toFixed(1)
    : null;

  const moodCounts = records.reduce((acc, r) => {
    if (r.mood) {
      acc[r.mood] = (acc[r.mood] || 0) + 1;
    }
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Statistics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-gray-600 text-sm mb-2">Total Records</div>
          <div className="text-4xl font-bold text-indigo-600">{stats.totalRecords}</div>
        </div>

        {stats.avgWeight && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-gray-600 text-sm mb-2">Average Weight</div>
            <div className="text-4xl font-bold text-indigo-600">{stats.avgWeight} kg</div>
            {weightTrend && (
              <div className="text-sm text-gray-500 mt-2">
                Trend: {weightTrend > 0 ? '+' : ''}{weightTrend} kg
              </div>
            )}
          </div>
        )}

        {stats.avgHeartRate && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-gray-600 text-sm mb-2">Average Heart Rate</div>
            <div className="text-4xl font-bold text-indigo-600">{stats.avgHeartRate} bpm</div>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-gray-600 text-sm mb-2">Total Steps</div>
          <div className="text-4xl font-bold text-indigo-600">
            {stats.totalSteps.toLocaleString()}
          </div>
        </div>

        {stats.avgSleepHours && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-gray-600 text-sm mb-2">Average Sleep</div>
            <div className="text-4xl font-bold text-indigo-600">{stats.avgSleepHours} hrs</div>
          </div>
        )}

        {Object.keys(moodCounts).length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-gray-600 text-sm mb-4">Mood Distribution</div>
            <div className="space-y-2">
              {Object.entries(moodCounts).map(([mood, count]) => (
                <div key={mood} className="flex items-center justify-between">
                  <span className="capitalize text-gray-700">{mood}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          mood === 'excellent' ? 'bg-green-500' :
                          mood === 'good' ? 'bg-blue-500' :
                          mood === 'okay' ? 'bg-yellow-500' :
                          mood === 'poor' ? 'bg-orange-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${(count / records.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold w-8 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {records.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Activity Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-indigo-600">
                {records.filter(r => r.steps).length}
              </div>
              <div className="text-sm text-gray-600">Days with Steps</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-600">
                {records.filter(r => r.heartRate).length}
              </div>
              <div className="text-sm text-gray-600">Days with Heart Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-600">
                {records.filter(r => r.sleepHours).length}
              </div>
              <div className="text-sm text-gray-600">Days with Sleep Data</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-600">
                {records.filter(r => r.weight).length}
              </div>
              <div className="text-sm text-gray-600">Days with Weight</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stats;

