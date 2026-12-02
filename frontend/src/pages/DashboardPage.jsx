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
  Share2,
  AlertCircle,
  Users,
  Shield,
  Eye,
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
      }

      if (platformsRes.success) {
        setPlatforms(platformsRes.data || []);
      }
    } catch (err) {
      console.error('Dashboard load error:', err);
      setError('Failed to load dashboard metrics. Please try refreshing.');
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
      setError(err.message || 'Failed to delete post');
      setDeletingPost(null);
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 mb-2">
            {isAdmin && <Shield className="h-3.5 w-3.5 text-indigo-600" />}
            <span>
              {isAdmin
                ? 'Administrator Monitoring Mode'
                : `Welcome back, ${user?.name || 'Creator'}`}
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            {isAdmin ? 'Platform Overview' : 'Creator Dashboard'}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-2xl">
            {isAdmin
              ? 'Monitor registered creators, review scheduled and live posts, and track global engagement.'
              : 'Track your multi-platform reach, upcoming content, and audience engagement.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isAdmin ? (
            <>
              <Link
                to="/creators"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Users className="h-4 w-4 text-slate-500" />
                <span>Creators</span>
              </Link>
              <Link
                to="/content"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
              >
                <Eye className="h-4 w-4" />
                <span>Inspect Posts</span>
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                setEditingPost(null);
                setIsPostModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Create Post</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-amber-50 p-4 text-xs font-medium text-amber-800 border border-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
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
              change="Active"
              trend="up"
              color="indigo"
            />
            <StatCard
              title="Global Posts"
              value={summary.totalPosts}
              icon={FileText}
              change="All authors"
              trend="neutral"
              color="blue"
            />
            <StatCard
              title="Published Live"
              value={summary.publishedPosts}
              icon={CheckCircle2}
              change="On feeds"
              trend="up"
              color="green"
            />
            <StatCard
              title="Global Engagement"
              value={summary.totalEngagement}
              icon={TrendingUp}
              change="Combined"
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
              change="+12% mo"
              trend="up"
              color="indigo"
            />
            <StatCard
              title="Published Posts"
              value={summary.publishedPosts}
              icon={CheckCircle2}
              change="Live"
              trend="up"
              color="green"
            />
            <StatCard
              title="Scheduled Posts"
              value={summary.scheduledPosts}
              icon={Clock}
              change="Queued"
              trend="neutral"
              color="blue"
            />
            <StatCard
              title="Total Engagement"
              value={summary.totalEngagement}
              icon={TrendingUp}
              change="+24% mo"
              trend="up"
              color="amber"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {isAdmin ? 'Platform Interaction Trends' : 'Engagement Overview'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAdmin
                  ? 'Monthly audience interactions across all registered creators'
                  : 'Monthly audience interactions (likes, comments, and shares)'}
              </p>
            </div>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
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
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                  name={isAdmin ? 'Platform Reach' : 'My Engagement'}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {isAdmin ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Creators Directory
                  </h2>
                  <p className="text-xs text-slate-500">
                    Monitored authors
                  </p>
                </div>
                <Link
                  to="/creators"
                  className="text-xs font-medium text-indigo-600 hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-2.5">
                {creators.slice(0, 3).map((creator) => (
                  <Link
                    key={creator._id}
                    to={`/content?creatorId=${creator._id}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-200 hover:bg-slate-100/70 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-8 w-8 shrink-0 rounded-full bg-indigo-600 text-white font-semibold text-xs flex items-center justify-center">
                        {creator.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">
                          {creator.name}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {creator.email}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0 ml-2">
                      <span className="text-xs font-semibold text-slate-700">
                        {creator.totalPosts} posts
                      </span>
                      <p className="text-[11px] text-slate-400">
                        {creator.totalEngagement?.toLocaleString() || 0} eng.
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <Link
                to="/creators"
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
              >
                Inspect All Creators →
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Connected Channels
                  </h2>
                  <p className="text-xs text-slate-500">
                    Active social profiles
                  </p>
                </div>
                <Link
                  to="/platforms"
                  className="text-xs font-medium text-indigo-600 hover:underline"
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
                    className="mt-3 inline-block rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                  >
                    Connect Platform
                  </Link>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {platforms.map((platform) => (
                    <div
                      key={platform._id}
                      className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 font-semibold text-xs">
                          {platform.platformName.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-800">
                            {platform.platformName}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            {platform.username}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0 ml-2">
                        <span className="inline-block text-xs font-semibold text-slate-700">
                          {platform.followersCount?.toLocaleString() || '1.2k'}
                        </span>
                        <p className="text-[10px] text-emerald-600 font-medium">
                          {platform.connectionStatus}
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
                className="text-xs font-medium text-slate-600 hover:text-indigo-600 transition-colors"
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
            <h2 className="text-base font-semibold text-slate-900">
              {isAdmin ? 'Recent Creator Posts' : 'Recent Posts'}
            </h2>
            <p className="text-xs text-slate-500">
              Click any post card to preview details and engagement
            </p>
          </div>
          <Link
            to="/content"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            <span>{isAdmin ? 'View All Content' : 'Manage Content'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12 rounded-xl border border-slate-200 bg-white">
            <div className="h-8 w-8 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : recentPosts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center">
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
        title={isAdmin ? 'Remove Post' : 'Delete Post'}
        message={`Are you sure you want to delete "${deletingPost?.title}"?`}
        loading={deleteLoading}
      />
    </div>
  );
};

export default DashboardPage;
