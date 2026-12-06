import React from 'react';
import { useSelector } from 'react-redux';
import { Users, CheckCircle2, XCircle, Clock, Briefcase, Award, AlertTriangle } from 'lucide-react';
import { selectOverallAttendanceStats, selectBelowThresholdStudents } from '../store/selectors';
import { selectFilters } from '../features/filters/filtersSlice';

export default function OverviewStats() {
  const stats = useSelector(selectOverallAttendanceStats);
  const belowThreshold = useSelector(selectBelowThresholdStudents);
  const { thresholdPercent } = useSelector(selectFilters);

  const cards = [
    {
      label: 'Total Students',
      value: stats.totalStudents,
      sub: `${stats.totalEntries} total attendance logs`,
      icon: Users,
      tone: 'indigo'
    },
    {
      label: 'Present (P)',
      value: stats.presentCount,
      sub: `Avg Attendance: ${stats.averageAttendanceRate}%`,
      icon: CheckCircle2,
      tone: 'emerald'
    },
    {
      label: 'Absent (A)',
      value: stats.absentCount,
      sub: `${belowThreshold.length} student(s) < ${thresholdPercent}%`,
      icon: XCircle,
      tone: 'rose'
    },
    {
      label: 'Late (L)',
      value: stats.lateCount,
      sub: `PL: ${stats.internshipCount} · E: ${stats.engagementCount}`,
      icon: Clock,
      tone: 'amber'
    }
  ];

  return (
    <section className="kpi-grid">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <article key={c.label} className={`kpi-card tone-${c.tone}`}>
            <div className="kpi-top">
              <span>{c.label}</span>
              <Icon size={18} />
            </div>
            <div className="kpi-value">{c.value}</div>
            <div className="kpi-sub">{c.sub}</div>
          </article>
        );
      })}

      <div className="badge-strip">
        <span>
          <Briefcase size={14} /> Internship Placed (PL): <strong>{stats.internshipCount}</strong>
        </span>
        <span>
          <Award size={14} /> Official Engagement (E): <strong>{stats.engagementCount}</strong>
        </span>
        <span className={belowThreshold.length > 0 ? 'warn-text' : ''}>
          <AlertTriangle size={14} /> Below {thresholdPercent}% Threshold:{' '}
          <strong>{belowThreshold.length}</strong>
        </span>
      </div>
    </section>
  );
}
