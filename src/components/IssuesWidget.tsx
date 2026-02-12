const IssuesWidget = () => {
    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm transition-colors duration-300">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight">My Issues</h2>
                <a href="#" className="text-slate-400 dark:text-slate-500 text-xs font-medium hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center transition-colors">
                    View all
                    <svg className="ml-1 w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            </div>
            <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
                <div className="text-emerald-500 dark:text-emerald-400 w-12 h-12 border-2 border-current rounded-full flex items-center justify-center mb-4 bg-emerald-50 dark:bg-emerald-900/10">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <p className="text-sm font-medium">You're all caught up!</p>
            </div>
        </div>
    );
};

export default IssuesWidget;