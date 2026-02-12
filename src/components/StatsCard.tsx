import React from 'react';

interface StatsCardProps {
    label: string;
    value: string | number;
    icon: React.ReactNode;
    iconBg: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon, iconBg }) => {
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between">
            <div>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">{label}</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{value}</p>
            </div>
            <div
                className="p-3 rounded-lg dark:opacity-80"
                style={{ backgroundColor: iconBg }}
            >
                {icon}
            </div>
        </div>
    );
};

export default StatsCard;
