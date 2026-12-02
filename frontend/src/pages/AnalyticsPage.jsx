import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import StatCard from '../components/StatCard';
import {
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#64748b', '#818cf8'];

const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await analyticsAPI.getSummary();
        if (res.success) {
          setData(res.data);
        }
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const summary = data?.summary || {
    totalLikes: 0,
    totalComments: 0,
    totalShares: 0,
    engagementRate: 0,
  };

  const platformBreakdown = data?.platformBreakdown || [];
  const contentTypeStats = data?.contentTypeStats || [];
  const monthlyTrend = data?.monthlyTrend || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Analytics &amp; Performance
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Audience engagement, interactions breakdown, and platform comparative metrics.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-slate-100 p-4 border border-slate-200 text-slate-700">
        <Info className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-semibold text-slate-900">
            Simulation Notice
          </p>
          <p className="text-slate-600 leading-relaxed">
            {data?.note ||
              'Post counts, publishing statuses, and connected accounts are computed live from MongoDB. Historical engagement curves and reach metrics represent simulated projections for academic demonstration.'}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 rounded-xl border border-slate-200 bg-white">
          <div className="h-9 w-9 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Likes"
              value={summary.totalLikes}
              icon={Heart}
              change="+18.4%"
              trend="up"
              color="indigo"
            />
            <StatCard
              title="Total Comments"
              value={summary.totalComments}
              icon={MessageCircle}
              change="+7.2%"
              trend="up"
              color="blue"
            />
            <StatCard
              title="Total Shares"
              value={summary.totalShares}
              icon={Share2}
              change="+14.9%"
              trend="up"
              color="green"
            />
            <StatCard
              title="Engagement Rate"
              value={`${summary.engagementRate || 4.8}%`}
              icon={TrendingUp}
              change="+0.8%"
              trend="up"
              color="amber"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Monthly Interaction Trends
                </h2>
                <p className="text-xs text-slate-500">
                  Likes, comments, and shares over the past 6 months
                </p>
              </div>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                6 Months
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyTrend} margin={{ top: 15, right: 10, left: -15, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      fontSize: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="likes" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Likes" />
                  <Bar dataKey="comments" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Comments" />
                  <Bar dataKey="shares" fill="#10b981" radius={[4, 4, 0, 0]} name="Shares" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-semibold text-slate-900 mb-1">
                Platform Comparison
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Posts and cumulative engagement per channel
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="py-3 px-4 rounded-l-lg">Platform</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-center">Posts</th>
                      <th className="py-3 px-4 text-right">Likes</th>
                      <th className="py-3 px-4 text-right">Comments</th>
                      <th className="py-3 px-4 rounded-r-lg text-right">Total Eng.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {platformBreakdown.map((item) => (
                      <tr key={item.platform} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-slate-800">
                          {item.platform}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${
                              item.isConnected
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {item.isConnected ? 'Connected' : 'Offline'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center font-medium text-slate-700">
                          {item.postCount}
                        </td>
                        <td className="py-3.5 px-4 text-right text-slate-600">
                          {item.likes.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right text-slate-600">
                          {item.comments.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right font-semibold text-indigo-600">
                          {item.engagement.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900 mb-1">
                  Format Distribution
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                  Breakdown by content format
                </p>

                {contentTypeStats.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-400">
                    No content formats recorded yet
                  </div>
                ) : (
                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={contentTypeStats}
                          dataKey="count"
                          nameKey="type"
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={72}
                          paddingAngle={3}
                        >
                          {contentTypeStats.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#ffffff',
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            fontSize: '12px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              <div className="mt-2 space-y-1.5 border-t border-slate-100 pt-3">
                {contentTypeStats.slice(0, 4).map((entry, idx) => (
                  <div key={entry.type} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                      />
                      <span className="text-slate-600 font-medium">{entry.type}</span>
                    </div>
                    <span className="font-semibold text-slate-800">{entry.count} posts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
