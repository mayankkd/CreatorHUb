import React, { useState, useEffect } from 'react';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostModal from '../components/PostModal';
import PostDetailsModal from '../components/PostDetailsModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  AlertCircle,
} from 'lucide-react';

const CalendarPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [currentDate, setCurrentDate] = useState(new Date());
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDateForNewPost, setSelectedDateForNewPost] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);
  const [deletingPost, setDeletingPost] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchCalendarPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await postsAPI.getAll();
      if (res.success) {
        setPosts(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load calendar posts:', err);
      setError(err.message || 'Failed to load calendar posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendarPosts();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => setCurrentDate(new Date());

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const formatDateKey = (y, m, d) => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  const postsByDate = {};
  posts.forEach((post) => {
    const rawDate = post.scheduledDate || post.createdAt;
    if (rawDate) {
      const parsed = new Date(rawDate);
      const dateKey = formatDateKey(
        parsed.getFullYear(),
        parsed.getMonth(),
        parsed.getDate()
      );
      if (!postsByDate[dateKey]) {
        postsByDate[dateKey] = [];
      }
      postsByDate[dateKey].push(post);
    }
  });

  const today = new Date();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  const handleDateClick = (dayNumber) => {
    if (isAdmin) return;
    const clickedDateStr = formatDateKey(year, month, dayNumber);
    setSelectedDateForNewPost(clickedDateStr);
    setEditingPost(null);
    setIsModalOpen(true);
  };

  const handleSavePost = async (formData) => {
    if (editingPost) {
      await postsAPI.update(editingPost._id, formData);
    } else {
      await postsAPI.create(formData);
    }
    await fetchCalendarPosts();
  };

  const handleConfirmDelete = async () => {
    if (!deletingPost) return;
    try {
      setDeleteLoading(true);
      await postsAPI.delete(deletingPost._id);
      setDeletingPost(null);
      setViewingPost(null);
      await fetchCalendarPosts();
    } catch (err) {
      setError(err.message || 'Failed to delete post');
      setDeletingPost(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  const platformBadgeStyles = {
    Instagram: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    YouTube: 'bg-rose-50 text-rose-700 border-rose-200',
    Facebook: 'bg-sky-50 text-sky-700 border-sky-200',
    LinkedIn: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Twitter: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Content Calendar
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            {isAdmin
              ? 'View scheduled and published release dates across creators.'
              : 'Plan releases visually. Click any date cell to schedule a post.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToToday}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Today
          </button>

          <div className="flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
            <button
              onClick={prevMonth}
              className="p-2 text-slate-600 hover:bg-slate-50 transition-colors"
              title="Previous Month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-3 text-xs font-semibold text-slate-800 min-w-[130px] text-center">
              {monthNames[month]} {year}
            </span>
            <button
              onClick={nextMonth}
              className="p-2 text-slate-600 hover:bg-slate-50 transition-colors"
              title="Next Month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {!isAdmin && (
            <button
              onClick={() => {
                setSelectedDateForNewPost(todayKey);
                setEditingPost(null);
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Post</span>
            </button>
          )}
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
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center py-2.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-slate-100">
            {Array.from({ length: firstDayIndex }).map((_, index) => (
              <div key={`empty-${index}`} className="min-h-[108px] bg-slate-50/60 p-2" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, index) => {
              const dayNumber = index + 1;
              const dateKey = formatDateKey(year, month, dayNumber);
              const isToday = dateKey === todayKey;
              const dayPosts = postsByDate[dateKey] || [];

              return (
                <div
                  key={dateKey}
                  onClick={() => handleDateClick(dayNumber)}
                  className={`group min-h-[108px] p-2 transition-colors flex flex-col justify-between ${
                    !isAdmin ? 'cursor-pointer hover:bg-slate-50' : ''
                  } ${isToday ? 'bg-indigo-50/40 ring-1 ring-inset ring-indigo-300' : 'bg-white'}`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                        isToday
                          ? 'bg-indigo-600 text-white font-semibold'
                          : 'text-slate-700 group-hover:text-indigo-600'
                      }`}
                    >
                      {dayNumber}
                    </span>

                    {!isAdmin && (
                      <span className="opacity-0 group-hover:opacity-100 text-[10px] text-indigo-600 font-medium transition-opacity">
                        + Add
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 space-y-1 flex-1 overflow-y-auto max-h-[78px]">
                    {dayPosts.map((post) => (
                      <div
                        key={post._id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewingPost(post);
                        }}
                        className={`cursor-pointer truncate rounded-md px-2 py-1 text-[11px] font-medium border transition-colors hover:opacity-90 ${
                          platformBadgeStyles[post.platform] || 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                        title={`${post.platform}: ${post.title}`}
                      >
                        <span className="font-semibold mr-1">{post.platform.slice(0, 2)}:</span>
                        <span>{post.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-indigo-600" />
          <span>
            {isAdmin
              ? 'Click any post badge to inspect full social preview and telemetry.'
              : 'Tip: Click any date cell to schedule a post for that day.'}
          </span>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-500"></span> Instagram
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500"></span> YouTube
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span> LinkedIn
          </span>
        </div>
      </div>

      <PostDetailsModal
        isOpen={!!viewingPost}
        onClose={() => setViewingPost(null)}
        post={viewingPost}
        onEdit={(p) => {
          setViewingPost(null);
          setEditingPost(p);
          setIsModalOpen(true);
        }}
        onDelete={(p) => {
          setViewingPost(null);
          setDeletingPost(p);
        }}
      />

      <PostModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingPost(null);
          setSelectedDateForNewPost(null);
        }}
        onSave={handleSavePost}
        editingPost={editingPost}
        initialDate={selectedDateForNewPost}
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

export default CalendarPage;
