const ProjectsWidget = () => {
    const projects = [
        { name: 'Website Redesign', tag: 'WEB', open: 4, color: 'bg-indigo-400' },
        { name: 'Mobile App', tag: 'MOB', open: 2, color: 'bg-purple-400' },
        { name: 'API Integration', tag: 'API', open: 2, color: 'bg-emerald-400' },
    ];

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm transition-colors duration-300">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight">Projects</h2>
                <button className="text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </div>
            <div className="space-y-4">
                {projects.map((project, index) => (
                    <div key={index} className="flex justify-between items-start">
                        <div className="flex items-start">
                            <span className={`w-2 h-2 rounded-full mr-3 ${project.color} opacity-90 mt-1.5`}></span>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{project.name}</span>
                                <span className="mt-1 w-fit text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 uppercase tracking-wide">{project.tag}</span>
                            </div>
                        </div>
                        <div className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">{project.open} open</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectsWidget;