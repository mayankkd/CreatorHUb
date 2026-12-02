import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  MessageCircle,
  Share2,
  Calendar,
  Edit2,
  Trash2,
  Copy,
  Check,
  Shield,
  Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PostDetailsModal = ({
  isOpen,
  onClose,
  post,
  onEdit,
  onDelete,
}) => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !post) return null;

  const isAdmin = user?.role === 'admin';
  const author = post.userId || {};
  const authorName = author.name || user?.name || 'Creator';
  const authorEmail = author.email || user?.email || '';
  const authorBio = author.bio || 'Digital Content Creator';

  const formatDate = (dateString) => {
    if (!dateString) return 'Not scheduled';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(post.caption || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusBadgeStyles = {
    Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Scheduled: 'bg-amber-50 text-amber-700 border-amber-200',
    Draft: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/40 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded-2xl bg-white shadow-xl border border-slate-200 my-6 overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="rounded-md bg-slate-900 text-white px-2.5 py-0.5 text-xs font-medium">
              {post.platform}
            </span>
            <span
              className={`rounded-md px-2.5 py-0.5 text-xs font-medium border ${
                statusBadgeStyles[post.status] || 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {post.status}
            </span>
            <span className="text-xs text-slate-500">
              {post.contentType}
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Post Preview
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {post.platform} Mockup
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden text-left">
              <div className="flex items-center justify-between p-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold text-xs">
                    {authorName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 leading-none">
                      {authorName}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      @{authorName.toLowerCase().replace(/\s+/g, '')} • {post.platform}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400">
                  {post.status === 'Published' ? 'Live' : 'Scheduled'}
                </span>
              </div>

              {post.imageUrl ? (
                <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60';
                    }}
                  />
                  {(post.contentType === 'Video' || post.contentType === 'Reel' || post.contentType === 'Short') && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="h-11 w-11 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow">
                        ▶
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 bg-slate-50 text-center border-b border-slate-100">
                  <p className="text-xs font-medium text-slate-600 italic">
                    &ldquo;{post.title}&rdquo;
                  </p>
                </div>
              )}

              <div className="p-3.5">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-slate-500">
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5 text-rose-500" />
                      <span>{post.likes?.toLocaleString() || 0}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5 text-slate-500" />
                      <span>{post.comments?.toLocaleString() || 0}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="h-3.5 w-3.5 text-slate-500" />
                      <span>{post.shares?.toLocaleString() || 0}</span>
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {post.contentType}
                  </span>
                </div>

                <div className="mt-2.5 text-xs text-slate-700">
                  <span className="font-semibold mr-1.5 text-slate-900">{authorName}</span>
                  <span className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {post.caption}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Title
                </span>
                <h3 className="text-base font-semibold text-slate-900 leading-snug mt-0.5">
                  {post.title}
                </h3>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Author
                  </span>
                  <span className="text-[11px] font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    {author.role === 'admin' ? 'Admin' : 'Creator'}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold text-sm">
                    {authorName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-slate-900">{authorName}</h4>
                    <p className="text-[11px] text-slate-500 truncate">{authorEmail}</p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {authorBio}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    Scheduled Date
                  </span>
                  <span className="font-medium text-slate-800">
                    {formatDate(post.scheduledDate || post.createdAt)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    Created On
                  </span>
                  <span className="text-slate-600">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  Engagement Metrics
                </span>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                    <p className="text-[10px] font-medium text-slate-400 uppercase">Likes</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {post.likes?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                    <p className="text-[10px] font-medium text-slate-400 uppercase">Comments</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {post.comments?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                    <p className="text-[10px] font-medium text-slate-400 uppercase">Shares</p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      {post.shares?.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCaption}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Caption</span>
                    </>
                  )}
                </button>

                {!isAdmin && onEdit && (
                  <button
                    onClick={() => {
                      onClose();
                      onEdit(post);
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                )}

                {onDelete && (
                  <button
                    onClick={() => {
                      onClose();
                      onDelete(post);
                    }}
                    className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-100 transition-colors"
                    title={isAdmin ? 'Admin Moderation: Delete Post' : 'Delete Post'}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{isAdmin ? 'Remove' : 'Delete'}</span>
                  </button>
                )}
              </div>

              {isAdmin && (
                <div className="rounded-lg bg-slate-100 p-2 text-center text-[11px] font-medium text-slate-600 flex items-center justify-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Admin monitoring view</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetailsModal;
