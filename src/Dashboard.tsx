import StatsCard from './components/StatsCard';
import IssuesWidget from './components/IssuesWidget';
import ProjectsWidget from './components/ProjectsWidget';

const Dashboard = () => {
    return (
        <div className="flex-1 ml-64 p-10 min-h-screen">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, Kshitish</h1>
                <p className="text-slate-500 mt-1 font-medium">This is My Project Management Dashboard</p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatsCard
                    label="Active Projects"
                    value="3"
                    iconBg="#eff6ff"
                    icon={
                        <svg className="w-5 h-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                        </svg>
                    }
                />
                <StatsCard
                    label="My Open Issues"
                    value="0"
                    iconBg="#fffbeb"
                    icon={
                        <svg className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 11l3 3L22 4"></path>
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                        </svg>
                    }
                />
                <StatsCard
                    label="Completed This Week"
                    value="1"
                    iconBg="#f0fdf4"
                    icon={
                        <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                    }
                />
                <StatsCard
                    label="Overdue"
                    value="0"
                    iconBg="#fef2f2"
                    icon={
                        <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                    }
                />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <IssuesWidget />
                </div>
                <div>
                    <ProjectsWidget />
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
