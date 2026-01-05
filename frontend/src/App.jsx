import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { LanguageProvider } from './contexts/LanguageContext'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Onboarding from './pages/Onboarding'
import WorkerDashboard from './pages/WorkerDashboard'
import ReportIssue from './pages/ReportIssue'
import EmergencyAssistance from './pages/EmergencyAssistance'
import RightsAssistant from './pages/RightsAssistant'
import WelfareSchemes from './pages/WelfareSchemes'
import CaseTracking from './pages/CaseTracking'
import NGODashboard from './pages/NGODashboard'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout><LandingPage /></Layout>} />
            <Route path="/onboarding" element={<Layout><Onboarding /></Layout>} />
            <Route path="/dashboard" element={<Layout><WorkerDashboard /></Layout>} />
            <Route path="/report" element={<Layout><ReportIssue /></Layout>} />
            <Route path="/emergency" element={<Layout><EmergencyAssistance /></Layout>} />
            <Route path="/rights" element={<Layout><RightsAssistant /></Layout>} />
            <Route path="/welfare" element={<Layout><WelfareSchemes /></Layout>} />
            <Route path="/cases" element={<Layout><CaseTracking /></Layout>} />
            <Route path="/ngo" element={<Layout><NGODashboard /></Layout>} />
            <Route path="/admin" element={<Layout><AdminDashboard /></Layout>} />
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App

