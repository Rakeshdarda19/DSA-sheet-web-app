import { useState, useEffect } from 'react';
import api from '../config/axios';
import DashboardLayout from '../components/DashboardLayout';

const Progress = () => {
  const [stats, setStats] = useState({ EASY: 0, MEDIUM: 0, HARD: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgressStats();
  }, []);

  const fetchProgressStats = async () => {
    try {
      const response = await api.get('/progress/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching progress stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-gray-600">Loading progress...</div>
        </div>
      </DashboardLayout>
    );
  }

  const getProgressColor = (percentage) => {
    if (percentage >= 70) return 'bg-green-500';
    if (percentage >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTextColor = (percentage) => {
    if (percentage >= 70) return 'text-green-700';
    if (percentage >= 40) return 'text-yellow-700';
    return 'text-red-700';
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Progress Reports</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Easy Level */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Easy</h2>
              <span className={`text-3xl font-bold ${getTextColor(stats.EASY)}`}>
                {stats.EASY}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(
                  stats.EASY
                )}`}
                style={{ width: `${stats.EASY}%` }}
              ></div>
            </div>
            {stats.details?.EASY && (
              <p className="text-sm text-gray-600 mt-2">
                {stats.details.EASY.completed} of {stats.details.EASY.total} problems completed
              </p>
            )}
          </div>

          {/* Medium Level */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Medium</h2>
              <span className={`text-3xl font-bold ${getTextColor(stats.MEDIUM)}`}>
                {stats.MEDIUM}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(
                  stats.MEDIUM
                )}`}
                style={{ width: `${stats.MEDIUM}%` }}
              ></div>
            </div>
            {stats.details?.MEDIUM && (
              <p className="text-sm text-gray-600 mt-2">
                {stats.details.MEDIUM.completed} of {stats.details.MEDIUM.total} problems completed
              </p>
            )}
          </div>

          {/* Hard Level */}
          <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Hard</h2>
              <span className={`text-3xl font-bold ${getTextColor(stats.HARD)}`}>
                {stats.HARD}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${getProgressColor(
                  stats.HARD
                )}`}
                style={{ width: `${stats.HARD}%` }}
              ></div>
            </div>
            {stats.details?.HARD && (
              <p className="text-sm text-gray-600 mt-2">
                {stats.details.HARD.completed} of {stats.details.HARD.total} problems completed
              </p>
            )}
          </div>
        </div>

        {/* Overall Summary */}
        <div className="mt-8 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg shadow-lg p-6 text-white">
          <h2 className="text-2xl font-semibold mb-4">Overall Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.details && (
              <>
                <div className="text-center">
                  <p className="text-4xl font-bold">{stats.details.EASY.total + stats.details.MEDIUM.total + stats.details.HARD.total}</p>
                  <p className="text-indigo-100">Total Problems</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold">
                    {stats.details.EASY.completed + stats.details.MEDIUM.completed + stats.details.HARD.completed}
                  </p>
                  <p className="text-indigo-100">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold">
                    {stats.details.EASY.total + stats.details.MEDIUM.total + stats.details.HARD.total -
                      (stats.details.EASY.completed + stats.details.MEDIUM.completed + stats.details.HARD.completed)}
                  </p>
                  <p className="text-indigo-100">Remaining</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Progress;
