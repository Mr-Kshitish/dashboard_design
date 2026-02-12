const ProjectsWidget = () => {
    const projects = [
        { name: 'Website Redesign', tag: 'WEB', open: 4, color: 'bg-indigo-400' },
        { name: 'Mobile App', tag: 'MOB', open: 2, color: 'bg-purple-400' },
        { name: 'API Integration', tag: 'API', open: 2, color: 'bg-emerald-400' },
    ];

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Projects</h2>
                <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </div>
            <div className="space-y-4">
                {projects.map((project, index) => (
                    <div key={index} className="flex justify-between items-center">
                        <div className="flex items-center">
                            <span className={`w-2 h-2 rounded-full mr-3 ${project.color}`}></span>
                            <span className="text-sm font-semibold text-slate-700">{project.name}</span>
                            <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 uppercase tracking-wide">{project.tag}</span>
                        </div>
                        <div className="text-xs font-medium text-slate-400">{project.open} open</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectsWidget;
