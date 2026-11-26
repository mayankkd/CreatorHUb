import React, { useState } from 'react';
import {
  X,
  Heart,
  MessageCircle,
  Share2,
  Calendar,
  Layers,
  Edit2,
  Trash2,
  Copy,
  Check,
  Shield,
  User,
  ExternalLink,
  Sparkles,
  BarChart2,
  Clock,
  Eye,
  CheckCircle2,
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

  const platformBadgeStyles = {
    Instagram: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white',
    YouTube: 'bg-red-600 text-white',
    Facebook: 'bg-blue-600 text-white',
    LinkedIn: 'bg-sky-700 text-white',
    Twitter: 'bg-slate-900 text-white',
  };

  const statusBadgeStyles = {
    Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Scheduled: 'bg-amber-50 text-amber-700 border-amber-200',
    Draft: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl bg-white shadow-2xl border border-slate-100 my-6 overflow-hidden animate-in fade-in zoom-in duration-150">

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/70">
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold shadow-xs ${
                platformBadgeStyles[post.platform] || 'bg-purple-600 text-white'
              }`}
            >
              {post.platform}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                statusBadgeStyles[post.status] || ''
              }`}
            >
              {post.status}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 font-medium">
              Format: <strong>{post.contentType}</strong>
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Live Feed Mockup
              </span>
              <span className="text-[11px] text-purple-600 font-medium flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                {post.platform} UI Preview
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden text-left">

              <div className="flex items-center justify-between p-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                    {authorName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-none">
                      {authorName}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      @{authorName.toLowerCase().replace(/\s+/g, '')} • {post.platform}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400">
                  {post.status === 'Published' ? 'Live' : 'Scheduled'}
                </span>
              </div>

              {post.imageUrl ? (
                <div className="relative h-56 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60';
                    }}
                  />
                  {post.contentType === 'Video' || post.contentType === 'Reel' || post.contentType === 'Short' ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="h-12 w-12 rounded-full bg-white/90 text-purple-700 flex items-center justify-center shadow-lg">
                        ▶
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="p-8 bg-gradient-to-br from-purple-50 to-indigo-50/50 text-center border-b border-slate-100">
                  <p className="text-xs font-medium text-slate-600 italic">
                    "{post.title}"
                  </p>
                </div>
              )}

              <div className="p-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-slate-600">
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <span className="flex items-center gap-1.5 text-red-600">
                      <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      <span>{post.likes?.toLocaleString() || 0}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-600">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments?.toLocaleString() || 0}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <Share2 className="h-4 w-4" />
                      <span>{post.shares?.toLocaleString() || 0}</span>
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {post.contentType}
                  </span>
                </div>

                <div className="mt-2 text-xs text-slate-700">
                  <span className="font-bold mr-1 text-slate-900">{authorName}</span>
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
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                  Post Headline
                </span>
                <h3 className="text-lg font-bold text-slate-900 leading-snug mt-0.5">
                  {post.title}
                </h3>
              </div>

              <div className="rounded-2xl bg-purple-50/60 border border-purple-100 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                    Content Author
                  </span>
                  <span className="text-[10px] font-semibold text-purple-800 bg-purple-200/60 px-2 py-0.5 rounded-full">
                    {author.role === 'admin' ? 'Admin' : 'Creator'}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="h-9 w-9 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                    {authorName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{authorName}</h4>
                    <p className="text-[11px] text-slate-500 truncate">{authorEmail}</p>
                    <p className="text-[10px] text-slate-400 italic mt-0.5">
                      "{authorBio}"
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-purple-600" />
                    Scheduled Date:
                  </span>
                  <span className="font-semibold text-slate-800">
                    {formatDate(post.scheduledDate || post.createdAt)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-blue-600" />
                    Created On:
                  </span>
                  <span className="text-slate-600">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Engagement Telemetry
                </span>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                    <p className="text-[10px] font-medium text-slate-400 uppercase">Likes</p>
                    <p className="text-base font-bold text-red-600 mt-0.5">
                      {post.likes?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                    <p className="text-[10px] font-medium text-slate-400 uppercase">Comments</p>
                    <p className="text-base font-bold text-blue-600 mt-0.5">
                      {post.comments?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                    <p className="text-[10px] font-medium text-slate-400 uppercase">Shares</p>
                    <p className="text-base font-bold text-emerald-600 mt-0.5">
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
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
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
                    className="flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-purple-700 shadow-sm transition-colors"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    <span>Edit Post</span>
                  </button>
                )}

                {onDelete && (
                  <button
                    onClick={() => {
                      onClose();
                      onDelete(post);
                    }}
                    className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/60 px-3 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors"
                    title={isAdmin ? 'Admin Moderation: Delete Post' : 'Delete Post'}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{isAdmin ? 'Moderate / Delete' : 'Delete'}</span>
                  </button>
                )}
              </div>

              {isAdmin && (
                <div className="rounded-xl bg-slate-100 p-2 text-center text-[11px] font-medium text-slate-600 flex items-center justify-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-purple-600" />
                  <span>Admin Mode: You are monitoring this creator's post.</span>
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
