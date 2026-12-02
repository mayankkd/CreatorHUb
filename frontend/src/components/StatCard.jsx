import React from 'react';

const StatCard = ({ title, value, icon: Icon, change, trend = 'up', color = 'indigo' }) => {
  const colorStyles = {
    indigo: {
      bg: 'bg-indigo-50',
      text: 'text-indigo-600',
    },
    purple: {
      bg: 'bg-slate-100',
      text: 'text-slate-700',
    },
    blue: {
      bg: 'bg-sky-50',
      text: 'text-sky-600',
    },
    green: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
    },
    amber: {
      bg: 'bg-amber-50',
      text: 'text-amber-600',
    },
  };

  const style = colorStyles[color] || colorStyles.indigo;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500">
          {title}
        </span>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${style.bg} ${style.text}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
          {value !== undefined && value !== null ? value.toLocaleString() : '0'}
        </h3>
        {change && (
          <span
            className={`inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full ${
              trend === 'up'
                ? 'text-emerald-700 bg-emerald-50'
                : 'text-slate-600 bg-slate-100'
            }`}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
