import React from 'react';

interface StatsCardProps {
    label: string;
    value: string | number;
    icon: React.ReactNode;
    iconBg: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon, iconBg }) => {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 flex justify-between items-start shadow-sm hover:shadow-md transition-shadow">
            <div>
                <div className="text-slate-500 text-sm font-medium mb-1">{label}</div>
                <div className="text-2xl font-bold text-slate-900 leading-none">{value}</div>
            </div>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: iconBg }}>
                {icon}
            </div>
        </div>
    );
};

export default StatsCard;
