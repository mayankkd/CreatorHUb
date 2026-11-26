import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../services/api';
import PostCard from '../components/PostCard';
import PostModal from '../components/PostModal';
import PostDetailsModal from '../components/PostDetailsModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import {
  Plus,
  Search,
  Filter,
  FileText,
  Layers,
  Sparkles,
  AlertCircle,
  RefreshCw,
  Shield,
  Eye,
  User,
} from 'lucide-react';

const ContentPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCreatorId = searchParams.get('creatorId') || 'All';

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedContentType, setSelectedContentType] = useState('All');
  const [selectedCreatorId, setSelectedCreatorId] = useState(initialCreatorId);

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);
  const [deletingPost, setDeletingPost] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get('search') !== null) {
      setSearchTerm(searchParams.get('search'));
    }
    if (searchParams.get('creatorId') !== null) {
      setSelectedCreatorId(searchParams.get('creatorId'));
    }
  }, [searchParams]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (searchTerm.trim()) params.search = searchTerm.trim();
      if (selectedPlatform !== 'All') params.platform = selectedPlatform;
      if (selectedStatus !== 'All') params.status = selectedStatus;
      if (selectedContentType !== 'All') params.contentType = selectedContentType;
      if (isAdmin && selectedCreatorId !== 'All') params.creatorId = selectedCreatorId;

      const res = await postsAPI.getAll(params);
      if (res.success) {
        setPosts(res.data || []);
      }
    } catch (err) {
      console.error('Fetch posts error:', err);
      setError(err.message || 'Failed to fetch content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPosts();
    }, 200);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, selectedPlatform, selectedStatus, selectedContentType, selectedCreatorId]);

  const handleSavePost = async (formData) => {
    if (editingPost) {
      await postsAPI.update(editingPost._id, formData);
    } else {
      await postsAPI.create(formData);
    }
    await fetchPosts();
  };

  const handleConfirmDelete = async () => {
    if (!deletingPost) return;
    try {
      setDeleteLoading(true);
      await postsAPI.delete(deletingPost._id);
      setDeletingPost(null);
      await fetchPosts();
    } catch (err) {
      alert(err.message || 'Failed to delete post');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedPlatform('All');
    setSelectedStatus('All');
    setSelectedContentType('All');
    setSelectedCreatorId('All');
    setSearchParams({});
  };

  const platformsList = ['All', 'Instagram', 'YouTube', 'LinkedIn', 'Facebook', 'Twitter'];
  const statusList = ['All', 'Published', 'Scheduled', 'Draft'];
  const contentTypeList = ['All', 'Image', 'Video', 'Reel', 'Short', 'Carousel', 'Post'];

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {isAdmin ? 'Global Posts Feed & Supervision' : 'My Content'}
            </h1>
            {isAdmin && (
              <span className="rounded-full bg-slate-900 text-white px-2.5 py-0.5 text-xs font-semibold flex items-center gap-1">
                <Shield className="h-3 w-3 text-purple-400" />
                Admin Monitoring
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {isAdmin
              ? 'Supervise and review posts published or scheduled by all creators on the platform.'
              : 'Create, search, filter, and organize all your social media posts in one place.'}
          </p>
        </div>

        {!isAdmin && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setEditingPost(null);
                setIsPostModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-purple-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Post</span>
            </button>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm space-y-3">

        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by post title, caption, hashtags..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-10 pr-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mr-1">
            <Filter className="h-3.5 w-3.5" />
            <span className="font-semibold">Filters:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {platformsList.map((platform) => (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                  selectedPlatform === platform
                    ? 'bg-purple-600 text-white font-semibold shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none"
          >
            {statusList.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>

          <select
            value={selectedContentType}
            onChange={(e) => setSelectedContentType(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none"
          >
            {contentTypeList.map((t) => (
              <option key={t} value={t}>
                Format: {t}
              </option>
            ))}
          </select>

          {isAdmin && selectedCreatorId !== 'All' && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-800">
              <User className="h-3 w-3" />
              <span>Filtered by Creator</span>
              <button
                onClick={() => setSelectedCreatorId('All')}
                className="ml-1 text-purple-600 hover:text-purple-900"
              >
                ✕
              </button>
            </span>
          )}

          {(searchTerm || selectedPlatform !== 'All' || selectedStatus !== 'All' || selectedContentType !== 'All' || selectedCreatorId !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-purple-600 font-semibold hover:underline ml-auto"
            >
              Reset All
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-700 border border-red-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="h-10 w-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
          <p className="mt-3 text-xs font-medium text-slate-500">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center">
          <FileText className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-slate-800">
            No content matches your filters
          </h3>
          <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query or clearing active filters.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              onClick={handleResetFilters}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Clear Filters
            </button>
            {!isAdmin && (
              <button
                onClick={() => {
                  setEditingPost(null);
                  setIsPostModalOpen(true);
                }}
                className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-purple-700"
              >
                + Create Post
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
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

export default ContentPage;
