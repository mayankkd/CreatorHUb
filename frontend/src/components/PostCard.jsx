import React from 'react';
import {
  Calendar,
  Heart,
  MessageCircle,
  Share2,
  Edit2,
  Trash2,
  Image,
  Video,
  Film,
  Layers,
  Eye,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post, onEdit, onDelete, onView }) => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const platformStyles = {
    Instagram: 'bg-pink-50 text-pink-700 border-pink-200',
    YouTube: 'bg-red-50 text-red-700 border-red-200',
    Facebook: 'bg-blue-50 text-blue-700 border-blue-200',
    LinkedIn: 'bg-sky-50 text-sky-700 border-sky-200',
    Twitter: 'bg-slate-100 text-slate-800 border-slate-300',
  };

  const statusStyles = {
    Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Scheduled: 'bg-amber-50 text-amber-700 border-amber-200',
    Draft: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  const renderContentTypeIcon = (type) => {
    switch (type) {
      case 'Video':
        return <Video className="h-3.5 w-3.5" />;
      case 'Reel':
      case 'Short':
        return <Film className="h-3.5 w-3.5" />;
      case 'Carousel':
        return <Layers className="h-3.5 w-3.5" />;
      default:
        return <Image className="h-3.5 w-3.5" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not scheduled';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const authorName = post.userId?.name || '';

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-md transition-all">

      {post.imageUrl ? (
        <div
          onClick={() => onView && onView(post)}
          className="relative h-44 w-full overflow-hidden bg-slate-100 cursor-pointer"
        >
          <img
            src={post.imageUrl}
            alt={post.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60';
            }}
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold border backdrop-blur-md bg-white/90 shadow-sm ${
                platformStyles[post.platform] || 'text-purple-700'
              }`}
            >
              {post.platform}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border backdrop-blur-md bg-white/90 shadow-sm ${
                statusStyles[post.status] || ''
              }`}
            >
              {post.status}
            </span>
          </div>

          <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-sm flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-purple-600" />
              Open Post
            </span>
          </div>
        </div>
      ) : (
        <div className="p-4 pb-0 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold border ${
              platformStyles[post.platform] || 'text-purple-700'
            }`}
          >
            {post.platform}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium border ${
              statusStyles[post.status] || ''
            }`}
          >
            {post.status}
          </span>
        </div>
      )}

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>

          {authorName && (
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-700 mb-1">
              <User className="h-3 w-3" />
              <span>By {authorName}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-1.5">
            <span className="flex items-center gap-1">
              {renderContentTypeIcon(post.contentType)}
              {post.contentType}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.scheduledDate || post.createdAt)}
            </span>
          </div>

          <h3
            onClick={() => onView && onView(post)}
            className="font-semibold text-slate-800 text-base leading-snug line-clamp-1 group-hover:text-purple-600 transition-colors cursor-pointer"
            title="Click to open full post details"
          >
            {post.title}
          </h3>

          <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {post.caption}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1 hover:text-red-500 transition-colors" title="Likes">
              <Heart className="h-3.5 w-3.5 text-red-500" />
              {post.likes || 0}
            </span>
            <span className="flex items-center gap-1 hover:text-blue-500 transition-colors" title="Comments">
              <MessageCircle className="h-3.5 w-3.5 text-blue-500" />
              {post.comments || 0}
            </span>
            <span className="flex items-center gap-1 hover:text-emerald-500 transition-colors" title="Shares">
              <Share2 className="h-3.5 w-3.5 text-emerald-500" />
              {post.shares || 0}
            </span>
          </div>

          <div className="flex items-center gap-1">

            <button
              onClick={() => onView && onView(post)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-purple-50 hover:text-purple-600 transition-colors"
              title="Open Post Details"
            >
              <Eye className="h-4 w-4" />
            </button>

            {!isAdmin && onEdit && (
              <button
                onClick={() => onEdit(post)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                title="Edit Post"
              >
                <Edit2 className="h-4 w-4" />
              </button>
            )}

            {onDelete && (
              <button
                onClick={() => onDelete(post)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                title={isAdmin ? 'Admin Moderation: Remove Post' : 'Delete Post'}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
