const Sidebar = () => {
    return (
        <div className="w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen fixed transition-colors duration-300">
            <div className="p-6 text-xl font-bold text-indigo-600">ProjectFlow</div>

            <nav className="flex-1 px-4">
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg mb-1">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    Dashboard
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg mb-1 transition-colors">
                    <svg className="w-5 h-5 mr-3 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                    Projects
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg mb-1 transition-colors">
                    <svg className="w-5 h-5 mr-3 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    My Issues
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg mb-1 transition-colors">
                    <svg className="w-5 h-5 mr-3 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Team
                </a>

                <div className="mt-8 mb-2 px-4 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Projects</span>
                    <button className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                    </button>
                </div>
                <div className="flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="w-2 h-2 rounded-full mr-3 bg-indigo-400"></span>
                    <span className="flex-1">Website Redesign</span>
                    <span className=" text-gray-500 dark:text-gray-400 text-[10px] font-bold px-1.5 py-0.5 rounded">WEB</span>
                </div>
                <div className="flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="w-2 h-2 rounded-full mr-3 bg-purple-400"></span>
                    <span className="flex-1">Mobile App</span>
                    <span className=" text-gray-500 dark:text-gray-400 text-[10px] font-bold px-1.5 py-0.5 rounded">MOB</span>
                </div>
                <div className="flex items-center px-4 py-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="w-2 h-2 rounded-full mr-3 bg-emerald-400"></span>
                    <span className="flex-1">API Integration</span>
                    <span className=" text-gray-500 dark:text-gray-400 text-[10px] font-bold px-1.5 py-0.5 rounded">API</span>
                </div>
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center px-2">
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 text-sm">KN</div>
                    <div className="ml-3">
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-tight">Kshitish Nayak</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate w-32">[nayakshitish171@gmail.com]</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
