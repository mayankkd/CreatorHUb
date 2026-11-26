import React from 'react';

const StatCard = ({ title, value, icon: Icon, change, trend = 'up', color = 'purple' }) => {
  const colorStyles = {
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      border: 'border-purple-100',
    },
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      border: 'border-blue-100',
    },
    green: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
      border: 'border-emerald-100',
    },
    amber: {
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      border: 'border-amber-100',
    },
  };

  const style = colorStyles[color] || colorStyles.purple;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.bg} ${style.text}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          {value !== undefined && value !== null ? value.toLocaleString() : '0'}
        </h3>
        {change && (
          <span
            className={`inline-flex items-center text-xs font-semibold ${
              trend === 'up' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 bg-slate-100'
            } px-2 py-0.5 rounded-full`}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
