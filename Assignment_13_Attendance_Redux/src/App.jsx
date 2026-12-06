import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  GraduationCap,
  CalendarCheck,
  Users,
  BarChart3,
  FileSpreadsheet,
  Activity
} from 'lucide-react';
import OverviewStats from './components/OverviewStats';
import MarkAttendancePanel from './components/MarkAttendancePanel';
import StudentsManager from './components/StudentsManager';
import AnalyticsCharts from './components/AnalyticsCharts';
import ReportsPanel from './components/ReportsPanel';
import MiddlewareLogModal from './components/MiddlewareLogModal';

const TABS = [
  { id: 'attendance', label: 'Mark Attendance', icon: CalendarCheck },
  { id: 'students', label: 'Students Directory', icon: Users },
  { id: 'analytics', label: 'Analytics & Alerts', icon: BarChart3 },
  { id: 'reports', label: 'Reports & CSV', icon: FileSpreadsheet }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('attendance');
  const [isLogsOpen, setIsLogsOpen] = useState(false);
  const totalActions = useSelector((state) => state.analytics.totalActions);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-logo">
              <GraduationCap size={22} />
            </div>
            <div>
              <h1>AttendPulse</h1>
              <span>Assignment 13 · Student Attendance Management (Redux Toolkit)</span>
            </div>
          </div>

          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() => setIsLogsOpen(true)}
          >
            <Activity size={15} /> Middleware Monitor ({totalActions})
          </button>
        </div>
      </header>

      <main className="main-container">
        <OverviewStats />

        <nav className="tabs-bar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {activeTab === 'attendance' && <MarkAttendancePanel />}
        {activeTab === 'students' && <StudentsManager />}
        {activeTab === 'analytics' && <AnalyticsCharts />}
        {activeTab === 'reports' && <ReportsPanel />}
      </main>

      <MiddlewareLogModal isOpen={isLogsOpen} onClose={() => setIsLogsOpen(false)} />

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} AttendPulse · Centralized State, Memoized Selectors, Custom
          Middleware & Persistent Storage with Redux Toolkit
        </p>
      </footer>
    </div>
  );
}
