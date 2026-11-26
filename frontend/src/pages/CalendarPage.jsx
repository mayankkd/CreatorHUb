import React, { useState, useEffect } from 'react';
import { postsAPI } from '../services/api';
import PostModal from '../components/PostModal';
import PostDetailsModal from '../components/PostDetailsModal';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Sparkles,
  Clock,
} from 'lucide-react';

const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDateForNewPost, setSelectedDateForNewPost] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);

  const fetchCalendarPosts = async () => {
    try {
      setLoading(true);
      const res = await postsAPI.getAll();
      if (res.success) {
        setPosts(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load calendar posts:', err);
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
      const dateKey = new Date(rawDate).toISOString().slice(0, 10);
      if (!postsByDate[dateKey]) {
        postsByDate[dateKey] = [];
      }
      postsByDate[dateKey].push(post);
    }
  });

  const today = new Date();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  const handleDateClick = (dayNumber) => {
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

  const platformBadgeStyles = {
    Instagram: 'bg-pink-100 text-pink-700 border-pink-200',
    YouTube: 'bg-red-100 text-red-700 border-red-200',
    Facebook: 'bg-blue-100 text-blue-700 border-blue-200',
    LinkedIn: 'bg-sky-100 text-sky-700 border-sky-200',
    Twitter: 'bg-slate-200 text-slate-800 border-slate-300',
  };

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Content Calendar
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Schedule releases visually and plan ahead. Click on any date to schedule a post.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToToday}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            Today
          </button>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <button
              onClick={prevMonth}
              className="p-2 text-slate-600 hover:bg-slate-100 transition-colors"
              title="Previous Month"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-3 text-xs font-bold text-slate-800 min-w-[130px] text-center">
              {monthNames[month]} {year}
            </span>
            <button
              onClick={nextMonth}
              className="p-2 text-slate-600 hover:bg-slate-100 transition-colors"
              title="Next Month"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => {
              setSelectedDateForNewPost(todayKey);
              setEditingPost(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-purple-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Post</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">

        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/70 text-center py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-slate-100 bg-slate-50/20">

          {Array.from({ length: firstDayIndex }).map((_, index) => (
            <div key={`empty-${index}`} className="min-h-[105px] bg-slate-50/40 p-2 opacity-50" />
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
                className={`group min-h-[110px] p-2 transition-colors cursor-pointer hover:bg-purple-50/30 flex flex-col justify-between ${
                  isToday ? 'bg-purple-50/40 ring-2 ring-inset ring-purple-400' : 'bg-white'
                }`}
              >

                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                      isToday
                        ? 'bg-purple-600 text-white shadow-sm'
                        : 'text-slate-700 group-hover:text-purple-600'
                    }`}
                  >
                    {dayNumber}
                  </span>

                  <span className="opacity-0 group-hover:opacity-100 text-[10px] text-purple-600 font-medium transition-opacity">
                    + Add
                  </span>
                </div>

                <div className="mt-1.5 space-y-1 flex-1 overflow-y-auto max-h-[80px]">
                  {dayPosts.map((post) => (
                    <div
                      key={post._id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setViewingPost(post);
                      }}
                      className={`truncate rounded-lg px-2 py-1 text-[11px] font-medium border shadow-xs transition-transform hover:scale-102 ${
                        platformBadgeStyles[post.platform] || 'bg-slate-100 text-slate-700'
                      }`}
                      title={`${post.platform}: ${post.title} (Click to open preview)`}
                    >
                      <span className="font-bold mr-1">{post.platform.slice(0, 2)}:</span>
                      <span>{post.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-purple-600" />
          <span>
            <strong>Pro Tip:</strong> Click directly on any calendar box to schedule a post for that specific date.
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-pink-500"></span> Instagram
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span> YouTube
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600"></span> LinkedIn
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
        onDelete={async (p) => {
          if (window.confirm(`Delete post "${p.title}"?`)) {
            await postsAPI.delete(p._id);
            setViewingPost(null);
            fetchCalendarPosts();
          }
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
    </div>
  );
};

export default CalendarPage;
