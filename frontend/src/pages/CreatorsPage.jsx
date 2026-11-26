import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';
import {
  Users,
  Search,
  FileText,
  TrendingUp,
  Share2,
  Calendar,
  ExternalLink,
  Shield,
  Sparkles,
  ArrowRight,
  Eye,
  CheckCircle2,
} from 'lucide-react';

const CreatorsPage = () => {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const fetchCreators = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await adminAPI.getCreators();
      if (res.success) {
        setCreators(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load creators directory:', err);
      setError(err.message || 'Failed to load creators directory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCreators();
  }, []);

  const filteredCreators = creators.filter((c) => {
    const term = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      (c.bio && c.bio.toLowerCase().includes(term))
    );
  });

  const totalPlatformPosts = creators.reduce((sum, c) => sum + (c.totalPosts || 0), 0);
  const totalGlobalEngagement = creators.reduce((sum, c) => sum + (c.totalEngagement || 0), 0);

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 sm:p-8 text-white shadow-lg">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-purple-200 backdrop-blur-md mb-2">
            <Shield className="h-3.5 w-3.5 text-purple-400" />
            <span>Admin Monitoring Cockpit</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Creators Directory & Oversight
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-xl">
            Supervise all content creators registered on CreatorHub. Monitor publishing activity, connected social media channels, and audience engagement telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-md text-center border border-white/10">
            <p className="text-[10px] uppercase font-bold text-slate-300">Total Creators</p>
            <p className="text-2xl font-black text-white">{creators.length}</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-md text-center border border-white/10">
            <p className="text-[10px] uppercase font-bold text-slate-300">Creator Posts</p>
            <p className="text-2xl font-black text-white">{totalPlatformPosts}</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search creator by name, email, or bio..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="h-10 w-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-3 text-xs text-slate-500">Loading creators directory...</p>
        </div>
      ) : filteredCreators.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center">
          <Users className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-2 text-sm font-bold text-slate-800">No creators found</h3>
          <p className="text-xs text-slate-500">No registered creators match your search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCreators.map((creator) => (
            <div
              key={creator._id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div>

                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-bold text-lg flex items-center justify-center shadow-md shadow-purple-500/20">
                      {creator.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {creator.name}
                      </h3>
                      <p className="text-xs text-slate-400">{creator.email}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>

                <p className="text-xs text-slate-600 italic line-clamp-2 mb-4">
                  "{creator.bio || 'Digital Content Creator'}"
                </p>

                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center border border-slate-100 mb-4">
                  <div>
                    <span className="text-[10px] font-medium text-slate-400 block uppercase">
                      Total Posts
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {creator.totalPosts}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-medium text-slate-400 block uppercase">
                      Published
                    </span>
                    <span className="text-sm font-bold text-emerald-600">
                      {creator.publishedCount}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-medium text-slate-400 block uppercase">
                      Engagement
                    </span>
                    <span className="text-sm font-bold text-purple-700">
                      {creator.totalEngagement?.toLocaleString() || 0}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Connected Platforms ({creator.connectedPlatformsCount || 0})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {creator.platforms?.length > 0 ? (
                      creator.platforms.map((pl, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg bg-slate-100 border border-slate-200/80 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                        >
                          <strong>{pl.name}:</strong> {pl.username}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">No platforms linked</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => navigate(`/content?creatorId=${creator._id}`)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-50 py-2.5 text-xs font-bold text-purple-700 hover:bg-purple-100 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Inspect Creator's Posts ({creator.totalPosts})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatorsPage;
