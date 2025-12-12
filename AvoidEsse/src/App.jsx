import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import DistrictWise from "./pages/DistrictWise";
import Reports from "./pages/Reports";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Navbar removed per new layout
import Sidebar from "./components/layout/Sidebar";

function Shell() {
  const location = useLocation();
  const isLanding = location.pathname === "/landing";
  const containerClass = isLanding ? "bg-slate-100" : "app-shell bg-slate-100";
  const contentClass = isLanding ? "flex-1 flex flex-col" : "flex-1 flex flex-col app-content";
  return (
    <div className={containerClass}>
      {!isLanding && (
        <div className="app-sidebar">
          <Sidebar />
        </div>
      )}

      <div className={contentClass}>
        <main className={isLanding ? "flex-1 p-0" : "flex-1 p-6"}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/district" element={<DistrictWise />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Shell />
    </Router>
  );
}

export default App;
