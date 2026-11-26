import React, { useState, useEffect } from 'react';
import { platformsAPI } from '../services/api';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import {
  Share2,
  Plus,
  Trash2,
  CheckCircle2,
  ExternalLink,
  Users,
  Sparkles,
  Info,
  AlertCircle,
  X,
} from 'lucide-react';

const availablePlatforms = [
  {
    name: 'Instagram',
    color: 'from-pink-500 to-rose-600',
    badge: 'bg-pink-100 text-pink-700',
    description: 'Photo and Reel publishing, hashtags, and story analytics.',
  },
  {
    name: 'YouTube',
    color: 'from-red-600 to-rose-700',
    badge: 'bg-red-100 text-red-700',
    description: 'Long-form videos, Shorts, community tabs, and watch time analytics.',
  },
  {
    name: 'LinkedIn',
    color: 'from-blue-600 to-sky-700',
    badge: 'bg-sky-100 text-sky-700',
    description: 'Professional articles, thought leadership carousels, and networking.',
  },
  {
    name: 'Facebook',
    color: 'from-blue-700 to-indigo-700',
    badge: 'bg-blue-100 text-blue-700',
    description: 'Audience pages, groups, video broadcasts, and social reach.',
  },
  {
    name: 'Twitter',
    color: 'from-slate-800 to-slate-900',
    badge: 'bg-slate-200 text-slate-800',
    description: 'Threads, announcements, short updates, and real-time community engagement.',
  },
];

const PlatformsPage = () => {
  const [connectedPlatforms, setConnectedPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPlatformName, setSelectedPlatformName] = useState('Instagram');
  const [username, setUsername] = useState('');
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState('');

  const [disconnectTarget, setDisconnectTarget] = useState(null);
  const [disconnectLoading, setDisconnectLoading] = useState(false);

  const fetchPlatforms = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await platformsAPI.getAll();
      if (res.success) {
        setConnectedPlatforms(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load platforms:', err);
      setError(err.message || 'Failed to fetch connected accounts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlatforms();
  }, []);

  const handleAddPlatform = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setAddError('Please enter a username or channel handle');
      return;
    }

    try {
      setAddLoading(true);
      setAddError('');
      const res = await platformsAPI.add({
        platformName: selectedPlatformName,
        username: username.trim(),
      });

      if (res.success) {
        setIsAddModalOpen(false);
        setUsername('');
        await fetchPlatforms();
      }
    } catch (err) {
      setAddError(err.message || 'Failed to connect platform account');
    } finally {
      setAddLoading(false);
    }
  };

  const handleConfirmDisconnect = async () => {
    if (!disconnectTarget) return;
    try {
      setDisconnectLoading(true);
      await platformsAPI.remove(disconnectTarget._id);
      setDisconnectTarget(null);
      await fetchPlatforms();
    } catch (err) {
      alert(err.message || 'Failed to disconnect account');
    } finally {
      setDisconnectLoading(false);
    }
  };

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Connected Social Platforms
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Connect and synchronize your social channels for cross-platform publishing.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedPlatformName('Instagram');
            setUsername('');
            setAddError('');
            setIsAddModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-purple-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Connect New Account</span>
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-2xl bg-purple-50 p-4 border border-purple-100 text-purple-900">
        <Info className="h-5 w-5 shrink-0 text-purple-600 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-semibold text-purple-950">
            Simulated Platform Integration Architecture
          </p>
          <p className="text-purple-800 leading-relaxed">
            In accordance with university MCA examination guidelines, this system utilizes simulated channel connections and realistic follower telemetry without requiring external third-party OAuth app developer approvals.
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700 border border-red-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {availablePlatforms.map((plat) => {

          const connectedAccount = connectedPlatforms.find(
            (cp) => cp.platformName.toLowerCase() === plat.name.toLowerCase()
          );

          return (
            <div
              key={plat.name}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${plat.color} text-white font-bold text-sm shadow-md`}
                    >
                      {plat.name.slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-800">
                        {plat.name}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        Official Channel
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      connectedAccount
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {connectedAccount ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Connected</span>
                      </>
                    ) : (
                      'Not Linked'
                    )}
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  {plat.description}
                </p>

                {connectedAccount && (
                  <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100 space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Handle:</span>
                      <span className="font-semibold text-slate-800">
                        {connectedAccount.username}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Followers:</span>
                      <span className="font-bold text-purple-700">
                        {connectedAccount.followersCount?.toLocaleString() || '12,500'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Sync Status:</span>
                      <span className="text-emerald-600 font-medium">Live Sync Active</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                {connectedAccount ? (
                  <button
                    onClick={() => setDisconnectTarget(connectedAccount)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/50 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Disconnect Account</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedPlatformName(plat.name);
                      setUsername('');
                      setAddError('');
                      setIsAddModalOpen(true);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-purple-700 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Connect {plat.name}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800">
                Connect {selectedPlatformName} Account
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {addError && (
              <div className="mb-4 rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700 border border-red-200">
                {addError}
              </div>
            )}

            <form onSubmit={handleAddPlatform} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Selected Platform
                </label>
                <select
                  value={selectedPlatformName}
                  onChange={(e) => setSelectedPlatformName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-purple-500 focus:outline-none"
                >
                  {availablePlatforms.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Account Username or Channel Handle *
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. @tech_creator or AaravVlogs"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  required
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addLoading}
                  className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-purple-700 disabled:opacity-50"
                >
                  {addLoading ? 'Connecting...' : 'Authorize & Connect'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <DeleteConfirmModal
        isOpen={!!disconnectTarget}
        onClose={() => setDisconnectTarget(null)}
        onConfirm={handleConfirmDisconnect}
        title={`Disconnect ${disconnectTarget?.platformName}?`}
        message={`Are you sure you want to disconnect account "${disconnectTarget?.username}"? Scheduled posts for this platform will be paused.`}
        loading={disconnectLoading}
      />
    </div>
  );
};

export default PlatformsPage;
