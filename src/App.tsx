import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="app-main">
        <Header />
        <Dashboard />
      </main>
    </div>
  )
}

export default App