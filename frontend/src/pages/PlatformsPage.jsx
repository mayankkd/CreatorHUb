import React, { useState, useEffect } from 'react';
import { platformsAPI } from '../services/api';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Info,
  AlertCircle,
  X,
} from 'lucide-react';

const availablePlatforms = [
  {
    name: 'Instagram',
    badgeClass: 'bg-slate-900 text-white',
    description: 'Photo and Reel publishing, hashtags, and story analytics.',
  },
  {
    name: 'YouTube',
    badgeClass: 'bg-rose-600 text-white',
    description: 'Long-form videos, Shorts, community tabs, and watch time metrics.',
  },
  {
    name: 'LinkedIn',
    badgeClass: 'bg-sky-700 text-white',
    description: 'Professional articles, carousels, and network updates.',
  },
  {
    name: 'Facebook',
    badgeClass: 'bg-indigo-600 text-white',
    description: 'Audience pages, groups, video broadcasts, and social reach.',
  },
  {
    name: 'Twitter',
    badgeClass: 'bg-slate-800 text-white',
    description: 'Threads, announcements, short updates, and community replies.',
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

  useEffect(() => {
    if (!isAddModalOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsAddModalOpen(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isAddModalOpen]);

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
      setError(err.message || 'Failed to disconnect account');
      setDisconnectTarget(null);
    } finally {
      setDisconnectLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Connected Platforms
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Connect and manage your social media channels for publishing.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedPlatformName('Instagram');
            setUsername('');
            setAddError('');
            setIsAddModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Connect Account</span>
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-slate-100 p-4 border border-slate-200 text-slate-700">
        <Info className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
        <div className="text-xs space-y-1">
          <p className="font-semibold text-slate-900">
            Simulated Channel Connections
          </p>
          <p className="text-slate-600 leading-relaxed">
            For academic demonstration, platform connections and follower metrics are simulated locally in MongoDB without requiring external OAuth app approvals.
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-4 text-xs font-medium text-rose-700 border border-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20 rounded-xl border border-slate-200 bg-white">
          <div className="h-9 w-9 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {availablePlatforms.map((plat) => {
            const connectedAccount = connectedPlatforms.find(
              (cp) => cp.platformName.toLowerCase() === plat.name.toLowerCase()
            );

            return (
              <div
                key={plat.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${plat.badgeClass} font-semibold text-xs`}
                      >
                        {plat.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {plat.name}
                        </h3>
                        <span className="text-[11px] text-slate-400">
                          Social Channel
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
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
                    <div className="rounded-lg bg-slate-50 p-3 border border-slate-200/80 space-y-1.5 mb-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">Handle</span>
                        <span className="font-medium text-slate-800">
                          {connectedAccount.username}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">Followers</span>
                        <span className="font-semibold text-slate-900">
                          {connectedAccount.followersCount?.toLocaleString() || '12,500'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">Sync Status</span>
                        <span className="text-emerald-600 font-medium">Active</span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  {connectedAccount ? (
                    <button
                      onClick={() => setDisconnectTarget(connectedAccount)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 py-2 text-xs font-medium text-rose-600 hover:bg-rose-100 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Disconnect</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedPlatformName(plat.name);
                        setUsername('');
                        setAddError('');
                        setIsAddModalOpen(true);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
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
      )}

      {isAddModalOpen && (
        <div
          onClick={() => setIsAddModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <h3 className="text-base font-semibold text-slate-900">
                Connect {selectedPlatformName} Account
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {addError && (
              <div className="mb-4 rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700 border border-rose-200">
                {addError}
              </div>
            )}

            <form onSubmit={handleAddPlatform} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Platform
                </label>
                <select
                  value={selectedPlatformName}
                  onChange={(e) => setSelectedPlatformName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-800 bg-white focus:border-indigo-500 focus:outline-none"
                >
                  {availablePlatforms.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Username or Channel Handle
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. @aarav_sharma or AaravVlogs"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
                  required
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-lg px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addLoading}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {addLoading ? 'Connecting...' : 'Connect Account'}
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
        message={`Are you sure you want to disconnect account "${disconnectTarget?.username}"?`}
        loading={disconnectLoading}
      />
    </div>
  );
};

export default PlatformsPage;
