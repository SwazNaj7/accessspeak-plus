import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import CommunicationHub from './pages/CommunicationHub';
import AccessibilityMap from './pages/AccessibilityMap';
import LearningCenter from './pages/LearningCenter';
import Community from './pages/Community';
import Tasks from './pages/Tasks';
import EmergencyTools from './pages/EmergencyTools';
import Settings from './pages/Settings';

function AppRoutes() {
  const { isOnboarded } = useApp();

  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route
        path="/onboarding"
        element={isOnboarded ? <Navigate to="/dashboard" /> : <Onboarding />}
      />
      <Route
        path="/dashboard"
        element={isOnboarded ? <Dashboard /> : <Navigate to="/onboarding" />}
      />
      <Route path="/communication" element={<CommunicationHub />} />
      <Route path="/map" element={<AccessibilityMap />} />
      <Route path="/learning" element={<LearningCenter />} />
      <Route path="/community" element={<Community />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/emergency" element={<EmergencyTools />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <AppRoutes />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
