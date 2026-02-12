const IssuesWidget = () => {
    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">My Issues</h2>
                <a href="#" className="text-slate-400 text-xs font-medium hover:text-indigo-600 flex items-center transition-colors">
                    View all
                    <svg className="ml-1 w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            </div>
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <div className="text-emerald-500 w-12 h-12 border-2 border-current rounded-full flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <p className="text-sm font-medium">No Open Issues</p>
            </div>
        </div>
    );
};

export default IssuesWidget;
