import Sidebar from './components/Sidebar'
import Dashboard from './Dashboard'

const App = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <Dashboard />
    </div>
  )
}

export default App
