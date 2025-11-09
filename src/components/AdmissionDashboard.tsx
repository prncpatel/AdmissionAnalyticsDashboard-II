import { useState, useEffect, useMemo } from 'react';
import { Users, UserCheck, UserX, Clock, RefreshCw, Calendar, Moon, Sun } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import MetricCard from './MetricCard';
// @ts-ignore
import { fetchAdmissionAnalytics } from '../api/analytics';

interface AnalyticsData {
  totalApplicants: number;
  verifiedApplicants: number;
  rejectedApplicants: number;
  pendingApplicants: number;
  programData: { program: string; applications: number }[];
  trendData: { date: string; applications: number }[];
}

const AdmissionDashboard = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [displayStartDate, setDisplayStartDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return date.toISOString().split('T')[0];
  });
  const [displayEndDate, setDisplayEndDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return date.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0]);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await fetchAdmissionAnalytics(startDate, endDate);
      if (response.success) {
        setAnalyticsData(response.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredTrendData = useMemo(() => {
    if (!analyticsData) return [];
    return analyticsData.trendData.filter(item => {
      const itemDate = new Date(item.date);
      return itemDate >= new Date(startDate) && itemDate <= new Date(endDate);
    });
  }, [analyticsData, startDate, endDate]);

  const handleRefresh = () => {
    loadData();
  };

  const handleDateFilter = () => {
    setStartDate(displayStartDate);
    setEndDate(displayEndDate);
    loadData();
  };

  const handleToggleTheme = () => {
    setDarkMode(!darkMode);
  };

  if (loading) {
    return (
      <div className={`min-h-screen bg-gradient-to-br ${darkMode ? 'from-gray-900 via-gray-800 to-gray-900' : 'from-blue-50 via-indigo-50 to-purple-50'} flex items-center justify-center`}>
        <div className="text-center">
          <RefreshCw className={`w-12 h-12 ${darkMode ? 'text-blue-400' : 'text-blue-600'} animate-spin mx-auto mb-4`} />
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-lg`}>Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className={`min-h-screen bg-gradient-to-br ${darkMode ? 'from-gray-900 via-gray-800 to-gray-900' : 'from-blue-50 via-indigo-50 to-purple-50'} flex items-center justify-center`}>
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 max-w-md text-center`}>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <Users className={`w-8 h-8 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
          </div>
          <h3 className={`text-xl font-semibold ${darkMode ? 'text-gray-100' : 'text-gray-800'} mb-2`}>No Data Available</h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>Unable to load admission analytics at this time.</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${darkMode ? 'from-gray-900 via-gray-800 to-gray-900' : 'from-blue-50 via-indigo-50 to-purple-50'} p-4 md:p-6 lg:p-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Admission Analytics Dashboard</h1>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Track and analyze admission applications in real-time</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleToggleTheme}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all shadow-lg hover:shadow-xl ${
                  darkMode
                    ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {darkMode ? 'Light' : 'Dark'}
              </button>
              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Applicants"
            value={analyticsData.totalApplicants}
            icon={Users}
            color="border-blue-600"
            highlight={true}
          />
          <MetricCard
            title="Verified Applicants"
            value={analyticsData.verifiedApplicants}
            icon={UserCheck}
            color="border-green-600"
            highlight={true}
          />
          <MetricCard
            title="Rejected Applicants"
            value={analyticsData.rejectedApplicants}
            icon={UserX}
            color="border-red-600"
            highlight={false}
          />
          <MetricCard
            title="Pending Review"
            value={analyticsData.pendingApplicants}
            icon={Clock}
            color="border-yellow-600"
            highlight={false}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Applications per Program</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.programData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#f0f0f0'} />
                <XAxis
                  dataKey="program"
                  angle={-45}
                  textAnchor="end"
                  height={120}
                  tick={{ fontSize: 12, fill: darkMode ? '#d1d5db' : '#666' }}
                />
                <YAxis tick={{ fill: darkMode ? '#d1d5db' : '#666' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`, borderRadius: '8px', color: darkMode ? '#fff' : '#000' }}
                />
                <Legend wrapperStyle={{ color: darkMode ? '#d1d5db' : '#666' }} />
                <Bar dataKey="applications" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Applications" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
            <div className="mb-4">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Application Trends</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-2 flex-1">
                  <Calendar className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  <input
                    type="date"
                    value={displayStartDate}
                    onChange={(e) => setDisplayStartDate(e.target.value)}
                    className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      darkMode
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'border-gray-300 bg-white text-gray-900'
                    }`}
                  />
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <Calendar className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  <input
                    type="date"
                    value={displayEndDate}
                    onChange={(e) => setDisplayEndDate(e.target.value)}
                    className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      darkMode
                        ? 'bg-gray-700 border-gray-600 text-white'
                        : 'border-gray-300 bg-white text-gray-900'
                    }`}
                  />
                </div>
                <button
                  onClick={handleDateFilter}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  Apply Filter
                </button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={filteredTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#f0f0f0'} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: darkMode ? '#d1d5db' : '#666' }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fill: darkMode ? '#d1d5db' : '#666' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`, borderRadius: '8px', color: darkMode ? '#fff' : '#000' }}
                />
                <Legend wrapperStyle={{ color: darkMode ? '#d1d5db' : '#666' }} />
                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  dot={{ fill: '#8b5cf6', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Daily Applications"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}>
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Program Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b-2 ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                  <th className={`text-left py-3 px-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Program</th>
                  <th className={`text-right py-3 px-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Applications</th>
                  <th className={`text-right py-3 px-4 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {[...analyticsData.programData]
                  .sort((a, b) => b.applications - a.applications)
                  .map((program, index) => {
                    const percentage = ((program.applications / analyticsData.totalApplicants) * 100).toFixed(1);
                    return (
                      <tr
                        key={index}
                        className={`border-b transition-colors ${
                          darkMode
                            ? 'border-gray-700 hover:bg-gray-700'
                            : 'border-gray-100 hover:bg-gray-50'
                        }`}
                      >
                        <td className={`py-3 px-4 font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>{program.program}</td>
                        <td className={`py-3 px-4 text-right ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{program.applications.toLocaleString()}</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className={`flex-1 max-w-[100px] rounded-full h-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{percentage}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionDashboard;
