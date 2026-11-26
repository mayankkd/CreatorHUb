import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsAPI, analyticsAPI, platformsAPI } from '../services/api';
import StatCard from '../components/StatCard';
import PostCard from '../components/PostCard';
import PostModal from '../components/PostModal';
import PostDetailsModal from '../components/PostDetailsModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import {
  FileText,
  CheckCircle2,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
  Sparkles,
  Share2,
  Calendar,
  AlertCircle,
  Users,
  Shield,
  Eye,
  Activity,
  Layers,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const DashboardPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [analytics, setAnalytics] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [upcomingPosts, setUpcomingPosts] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);
  const [deletingPost, setDeletingPost] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const [analyticsRes, postsRes, platformsRes] = await Promise.all([
        analyticsAPI.getSummary(),
        postsAPI.getAll(),
        platformsAPI.getAll(),
      ]);

      if (analyticsRes.success) {
        setAnalytics(analyticsRes.data);
        if (analyticsRes.data?.creatorsDirectory) {
          setCreators(analyticsRes.data.creatorsDirectory);
        }
      }

      if (postsRes.success) {
        const allPosts = postsRes.data || [];
        setRecentPosts(allPosts.slice(0, 4));
        setUpcomingPosts(
          allPosts
            .filter((p) => p.status === 'Scheduled')
            .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
            .slice(0, 3)
        );
      }

      if (platformsRes.success) {
        setPlatforms(platformsRes.data || []);
      }
    } catch (err) {
      console.error('Dashboard load error:', err);
      setError('Failed to load dashboard metrics. Please ensure backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleSavePost = async (postData) => {
    if (editingPost) {
      await postsAPI.update(editingPost._id, postData);
    } else {
      await postsAPI.create(postData);
    }
    await loadDashboardData();
  };

  const handleConfirmDelete = async () => {
    if (!deletingPost) return;
    try {
      setDeleteLoading(true);
      await postsAPI.delete(deletingPost._id);
      setDeletingPost(null);
      await loadDashboardData();
    } catch (err) {
      alert(err.message || 'Failed to delete post');
    } finally {
      setDeleteLoading(false);
    }
  };

  const summary = analytics?.summary || {
    totalPosts: 0,
    publishedPosts: 0,
    scheduledPosts: 0,
    totalEngagement: 0,
    totalCreatorsCount: 3,
  };

  const monthlyChartData = analytics?.monthlyTrend || [
    { month: 'Jan', total: 400 },
    { month: 'Feb', total: 700 },
    { month: 'Mar', total: 1100 },
    { month: 'Apr', total: 1600 },
    { month: 'May', total: 2100 },
    { month: 'Jun', total: 2800 },
  ];

  return (
    <div className="space-y-6">

      {isAdmin ? (

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 sm:p-8 text-white shadow-xl">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/20 border border-purple-400/30 px-3 py-1 text-xs font-semibold text-purple-200 backdrop-blur-md mb-2">
              <Shield className="h-3.5 w-3.5 text-purple-400" />
              <span>Administrator Oversight & Monitoring Mode</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Platform Admin Cockpit
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Supervising all registered creators and their published content. As an administrator, you monitor compliance, aggregate performance telemetry, and review posts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/creators"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-900 shadow-md hover:bg-slate-100 transition-all hover:scale-102"
            >
              <Users className="h-4 w-4 text-purple-600" />
              <span>Creators Directory</span>
            </Link>
            <Link
              to="/content"
              className="inline-flex items-center gap-2 rounded-2xl bg-purple-600/80 hover:bg-purple-600 border border-purple-400/30 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition-all"
            >
              <Eye className="h-4 w-4" />
              <span>Inspect All Posts</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-600 p-6 sm:p-8 text-white shadow-lg shadow-purple-600/10">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-md mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Welcome back, {user?.name || 'Creator'}!</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Creator Dashboard
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-purple-100 max-w-xl">
              Monitor your multi-platform reach, scheduled releases, and audience engagement from one unified cockpit.
            </p>
          </div>

          <div>
            <button
              onClick={() => {
                setEditingPost(null);
                setIsPostModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-purple-700 shadow-md hover:bg-purple-50 transition-all hover:scale-105"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Post</span>
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-2xl bg-amber-50 p-4 text-xs font-medium text-amber-800 border border-amber-200">
          <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isAdmin ? (
          <>
            <StatCard
              title="Registered Creators"
              value={summary.totalCreatorsCount || creators.length || 3}
              icon={Users}
              change="Platform Authors"
              trend="up"
              color="purple"
            />
            <StatCard
              title="Global Posts"
              value={summary.totalPosts}
              icon={FileText}
              change="Across all creators"
              trend="up"
              color="blue"
            />
            <StatCard
              title="Published Live"
              value={summary.publishedPosts}
              icon={CheckCircle2}
              change="Active on feeds"
              trend="up"
              color="green"
            />
            <StatCard
              title="Global Engagement"
              value={summary.totalEngagement}
              icon={TrendingUp}
              change="Combined reach"
              trend="up"
              color="amber"
            />
          </>
        ) : (
          <>
            <StatCard
              title="Total Posts"
              value={summary.totalPosts}
              icon={FileText}
              change="+12% this month"
              trend="up"
              color="purple"
            />
            <StatCard
              title="Published Posts"
              value={summary.publishedPosts}
              icon={CheckCircle2}
              change="Live content"
              trend="up"
              color="green"
            />
            <StatCard
              title="Scheduled Posts"
              value={summary.scheduledPosts}
              icon={Clock}
              change="In pipeline"
              trend="up"
              color="blue"
            />
            <StatCard
              title="Total Engagement"
              value={summary.totalEngagement}
              icon={TrendingUp}
              change="+24% vs last mo"
              trend="up"
              color="amber"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                {isAdmin ? 'Platform-Wide Interaction Trends' : 'Engagement Overview'}
              </h2>
              <p className="text-xs text-slate-500">
                {isAdmin
                  ? 'Total audience interactions across all registered creators'
                  : 'Monthly audience interactions (likes, comments, and shares)'}
              </p>
            </div>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700"
            >
              <span>Full Analytics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                  name={isAdmin ? 'Platform Reach' : 'My Engagement'}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {isAdmin ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-800">
                    Creators Directory
                  </h2>
                  <p className="text-xs text-slate-500">
                    Active creators being monitored
                  </p>
                </div>
                <Link
                  to="/creators"
                  className="text-xs font-semibold text-purple-600 hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {creators.slice(0, 3).map((creator) => (
                  <div
                    key={creator._id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-purple-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center">
                        {creator.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800 line-clamp-1">
                          {creator.name}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate max-w-[110px]">
                          {creator.email}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-purple-700">
                        {creator.totalPosts} posts
                      </span>
                      <p className="text-[10px] text-slate-500">
                        {creator.totalEngagement?.toLocaleString() || 0} eng.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <Link
                to="/creators"
                className="text-xs font-bold text-purple-600 hover:text-purple-700"
              >
                Inspect All Registered Creators →
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-800">
                    Platforms Active
                  </h2>
                  <p className="text-xs text-slate-500">
                    Connected publishing channels
                  </p>
                </div>
                <Link
                  to="/platforms"
                  className="text-xs font-semibold text-purple-600 hover:underline"
                >
                  Manage
                </Link>
              </div>

              {platforms.length === 0 ? (
                <div className="text-center py-8">
                  <Share2 className="mx-auto h-8 w-8 text-slate-300" />
                  <p className="mt-2 text-xs text-slate-500">No platforms linked yet</p>
                  <Link
                    to="/platforms"
                    className="mt-3 inline-block rounded-xl bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700"
                  >
                    Connect Platform
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {platforms.map((platform) => (
                    <div
                      key={platform._id}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/80 border border-slate-100 hover:bg-slate-100/60 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700 font-bold text-xs">
                          {platform.platformName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">
                            {platform.platformName}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate max-w-[120px]">
                            {platform.username}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="inline-block text-xs font-bold text-slate-700">
                          {platform.followersCount?.toLocaleString() || '1.2k'}
                        </span>
                        <p className="text-[10px] text-emerald-600 font-medium">
                          ● {platform.connectionStatus}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <Link
                to="/platforms"
                className="text-xs font-semibold text-slate-600 hover:text-purple-600 transition-colors"
              >
                + Link Another Channel
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              {isAdmin ? 'Recent Posts Across All Creators' : 'Recent Posts'}
            </h2>
            <p className="text-xs text-slate-500">
              {isAdmin
                ? 'Click on any post to inspect full social mockup preview and performance metrics'
                : 'Click on any post to open full social media preview and details'}
            </p>
          </div>
          <Link
            to="/content"
            className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700"
          >
            <span>{isAdmin ? 'Monitor All Content' : 'View All Content'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center">
            <FileText className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-2 text-sm font-medium text-slate-600">No posts available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentPosts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onView={(p) => setViewingPost(p)}
                onEdit={(p) => {
                  setEditingPost(p);
                  setIsPostModalOpen(true);
                }}
                onDelete={(p) => setDeletingPost(p)}
              />
            ))}
          </div>
        )}
      </div>

      <PostDetailsModal
        isOpen={!!viewingPost}
        onClose={() => setViewingPost(null)}
        post={viewingPost}
        onEdit={(p) => {
          setEditingPost(p);
          setIsPostModalOpen(true);
        }}
        onDelete={(p) => setDeletingPost(p)}
      />

      <PostModal
        isOpen={isPostModalOpen}
        onClose={() => {
          setIsPostModalOpen(false);
          setEditingPost(null);
        }}
        onSave={handleSavePost}
        editingPost={editingPost}
      />

      <DeleteConfirmModal
        isOpen={!!deletingPost}
        onClose={() => setDeletingPost(null)}
        onConfirm={handleConfirmDelete}
        title={isAdmin ? 'Moderate / Remove Post' : 'Delete Post'}
        message={`Are you sure you want to delete "${deletingPost?.title}"?`}
        loading={deleteLoading}
      />
    </div>
  );
};

export default DashboardPage;
