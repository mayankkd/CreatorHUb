import React, { useState, useEffect } from 'react';
import { X, Sparkles, Image, Calendar, Layers, Check } from 'lucide-react';

const sampleImages = [
  { label: 'Workspace', url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60' },
  { label: 'Podcast & Audio', url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=60' },
  { label: 'Creative Design', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60' },
  { label: 'Analytics Chart', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60' },
  { label: 'Video Production', url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=60' },
];

const PostModal = ({ isOpen, onClose, onSave, editingPost = null, initialDate = null }) => {
  const [formData, setFormData] = useState({
    title: '',
    caption: '',
    platform: 'Instagram',
    contentType: 'Image',
    status: 'Draft',
    scheduledDate: '',
    imageUrl: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingPost) {
      setFormData({
        title: editingPost.title || '',
        caption: editingPost.caption || '',
        platform: editingPost.platform || 'Instagram',
        contentType: editingPost.contentType || 'Image',
        status: editingPost.status || 'Draft',
        scheduledDate: editingPost.scheduledDate
          ? new Date(editingPost.scheduledDate).toISOString().slice(0, 10)
          : '',
        imageUrl: editingPost.imageUrl || '',
      });
    } else {
      setFormData({
        title: '',
        caption: '',
        platform: 'Instagram',
        contentType: 'Image',
        status: initialDate ? 'Scheduled' : 'Draft',
        scheduledDate: initialDate || new Date().toISOString().slice(0, 10),
        imageUrl: sampleImages[0].url,
      });
    }
    setError('');
  }, [editingPost, initialDate, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Please enter a post title');
      return;
    }
    if (!formData.caption.trim()) {
      setError('Please enter a caption or description');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onSave(formData);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-100 my-8 overflow-hidden">

        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
              <Sparkles className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">
              {editingPost ? 'Edit Post' : 'Create New Post'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <div className="mx-6 mt-4 rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Post Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. 5 Game-Changing Tools for Notion Creators"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Caption & Content *
            </label>
            <textarea
              name="caption"
              rows={3}
              value={formData.caption}
              onChange={handleChange}
              placeholder="Write an engaging caption, hashtags (#creator, #tech), and call to action..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Social Platform
              </label>
              <select
                name="platform"
                value={formData.platform}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Facebook">Facebook</option>
                <option value="Twitter">Twitter / X</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Content Type
              </label>
              <select
                name="contentType"
                value={formData.contentType}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="Image">Single Image</option>
                <option value="Video">Video</option>
                <option value="Reel">Reel</option>
                <option value="Short">YouTube Short</option>
                <option value="Carousel">Carousel / Slides</option>
                <option value="Post">Text Post / Article</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Publication Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="Draft">Draft (Work in progress)</option>
                <option value="Scheduled">Scheduled (Auto-publish)</option>
                <option value="Published">Published (Live now)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Schedule Date
              </label>
              <input
                type="date"
                name="scheduledDate"
                value={formData.scheduledDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Cover Image URL
              </label>
              <span className="text-[11px] text-slate-400">Optional or pick a preset</span>
            </div>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />

            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="text-[11px] text-slate-400 self-center mr-1">Presets:</span>
              {sampleImages.map((img) => (
                <button
                  key={img.label}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, imageUrl: img.url }))}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all ${
                    formData.imageUrl === img.url
                      ? 'bg-purple-100 text-purple-700 border-purple-300 font-semibold'
                      : 'bg-slate-100/70 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {img.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-purple-700 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500/40 disabled:opacity-50"
            >
              {loading ? 'Saving...' : editingPost ? 'Update Post' : 'Save Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostModal;
