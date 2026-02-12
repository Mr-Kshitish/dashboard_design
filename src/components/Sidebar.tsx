const Sidebar = () => {
    return (
        <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed">
            <div className="p-6 text-xl font-bold text-indigo-600">ProjectFlow</div>

            <nav className="flex-1 px-4">
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg mb-1">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    Dashboard
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg mb-1 transition-colors">
                    <svg className="w-5 h-5 mr-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                    Projects
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg mb-1 transition-colors">
                    <svg className="w-5 h-5 mr-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    My Issues
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg mb-1 transition-colors">
                    <svg className="w-5 h-5 mr-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Team
                </a>

                <div className="mt-8 mb-2 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Projects</div>
                <div className="flex items-center px-4 py-2 text-sm text-slate-700">
                    <span className="w-2 h-2 rounded-full mr-3 bg-indigo-400"></span>
                    Website Redesign
                </div>
                <div className="flex items-center px-4 py-2 text-sm text-slate-700">
                    <span className="w-2 h-2 rounded-full mr-3 bg-purple-400"></span>
                    Mobile App
                </div>
                <div className="flex items-center px-4 py-2 text-sm text-slate-700">
                    <span className="w-2 h-2 rounded-full mr-3 bg-emerald-400"></span>
                    API Integration
                </div>
            </nav>

            <div className="p-4 border-t border-slate-200">
                <div className="flex items-center px-2">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm">KN</div>
                    <div className="ml-3">
                        <div className="text-sm font-semibold text-slate-900 leading-tight">Kshitish Nayak</div>
                        <div className="text-xs text-slate-500 truncate w-32">[nayakshitish171@gmail.com]</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
