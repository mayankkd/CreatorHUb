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
    <div className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-sm">
      {post.imageUrl ? (
        <div
          onClick={() => onView && onView(post)}
          className="relative h-40 w-full overflow-hidden bg-slate-100 cursor-pointer"
        >
          <img
            src={post.imageUrl}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60';
            }}
          />
          <div className="absolute top-2.5 left-2.5 flex gap-1.5">
            <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium bg-white/95 text-slate-700 border border-slate-200/80 shadow-sm">
              {post.platform}
            </span>
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium border shadow-sm ${
                statusStyles[post.status] || 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {post.status}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-4 pb-0 flex items-center justify-between">
          <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
            {post.platform}
          </span>
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium border ${
              statusStyles[post.status] || 'bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            {post.status}
          </span>
        </div>
      )}

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {authorName && (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 mb-1">
              <User className="h-3 w-3" />
              <span>{authorName}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400 mb-1.5">
            <span className="flex items-center gap-1">
              {renderContentTypeIcon(post.contentType)}
              {post.contentType}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(post.scheduledDate || post.createdAt)}
            </span>
          </div>

          <h3
            onClick={() => onView && onView(post)}
            className="font-semibold text-slate-900 text-sm leading-snug line-clamp-1 hover:text-indigo-600 transition-colors cursor-pointer"
            title="Click to open post details"
          >
            {post.title}
          </h3>

          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {post.caption}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1" title="Likes">
              <Heart className="h-3.5 w-3.5 text-slate-400" />
              {post.likes || 0}
            </span>
            <span className="flex items-center gap-1" title="Comments">
              <MessageCircle className="h-3.5 w-3.5 text-slate-400" />
              {post.comments || 0}
            </span>
            <span className="flex items-center gap-1" title="Shares">
              <Share2 className="h-3.5 w-3.5 text-slate-400" />
              {post.shares || 0}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onView && onView(post)}
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              title="Open Post Details"
            >
              <Eye className="h-4 w-4" />
            </button>

            {!isAdmin && onEdit && (
              <button
                onClick={() => onEdit(post)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                title="Edit Post"
              >
                <Edit2 className="h-4 w-4" />
              </button>
            )}

            {onDelete && (
              <button
                onClick={() => onDelete(post)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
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
