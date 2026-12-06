import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { AlertTriangle, Sliders } from 'lucide-react';
import {
  selectStudentAttendanceSummaries,
  selectBelowThresholdStudents,
  selectSubjectSummaries,
  selectDateSummaries,
  selectOverallAttendanceStats
} from '../store/selectors';
import { selectFilters, setThresholdPercent } from '../features/filters/filtersSlice';

const PIE_COLORS = ['#10b981', '#ef4444', '#f59e0b', '#6366f1', '#06b6d4'];

export default function AnalyticsCharts() {
  const dispatch = useDispatch();
  const { thresholdPercent } = useSelector(selectFilters);
  const studentSummaries = useSelector(selectStudentAttendanceSummaries);
  const belowThreshold = useSelector(selectBelowThresholdStudents);
  const subjectSummaries = useSelector(selectSubjectSummaries);
  const dateSummaries = useSelector(selectDateSummaries);
  const overall = useSelector(selectOverallAttendanceStats);

  const pieData = [
    { name: 'Present (P)', value: overall.presentCount },
    { name: 'Absent (A)', value: overall.absentCount },
    { name: 'Late (L)', value: overall.lateCount },
    { name: 'Internship (PL)', value: overall.internshipCount },
    { name: 'Engagement (E)', value: overall.engagementCount }
  ].filter((d) => d.value > 0);

  const chronologicalDates = [...dateSummaries].reverse();

  return (
    <div className="panel-stack">
      <div className="card">
        <div className="card-head">
          <div>
            <h2>
              <Sliders size={18} /> Configurable Attendance Threshold Alert
            </h2>
            <p className="muted">
              Students whose attendance falls below {thresholdPercent}% are flagged automatically by
              memoized Redux selectors.
            </p>
          </div>
          <div className="threshold-control">
            <input
              type="range"
              min="10"
              max="90"
              step="5"
              value={thresholdPercent}
              onChange={(e) => dispatch(setThresholdPercent(e.target.value))}
            />
            <strong>{thresholdPercent}%</strong>
          </div>
        </div>

        {belowThreshold.length === 0 ? (
          <div className="alert success">
            All active students meet or exceed the {thresholdPercent}% attendance threshold.
          </div>
        ) : (
          <div className="alert-cards-grid">
            {belowThreshold.map((st) => (
              <div key={st.id} className="threshold-alert-card">
                <div className="threshold-top">
                  <AlertTriangle size={16} color="#fb7185" />
                  <strong>{st.name}</strong>
                  <span className="pct-danger">{st.percentage}%</span>
                </div>
                <div className="muted">
                  {st.id} · {st.department} Sem {st.semester}-{st.section} ({st.attendedClasses}/
                  {st.totalClasses} classes)
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="charts-grid">
        <div className="card chart-card">
          <h3>Individual Student Attendance (%)</h3>
          <ResponsiveContainer width="100%" height={270}>
            <BarChart data={studentSummaries}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
              <Tooltip />
              <Bar dataKey="percentage" name="Attendance %" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <h3>Status Distribution (P / A / L / PL / E)</h3>
          <ResponsiveContainer width="100%" height={270}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {pieData.map((entry, idx) => (
                  <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card span-2-chart">
          <h3>Daily Attendance Percentage Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chronologicalDates}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="percentage"
                name="Daily Attendance %"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="summaries-grid">
        <div className="card">
          <h3>Summary by Subject</h3>
          <div className="table-wrap" style={{ marginTop: '0.75rem' }}>
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Attended / Total</th>
                  <th>Late</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {subjectSummaries.map((sub) => (
                  <tr key={sub.code}>
                    <td>
                      <strong>{sub.code}</strong> · {sub.name}
                    </td>
                    <td>
                      {sub.attended} / {sub.total}
                    </td>
                    <td>{sub.late}</td>
                    <td>
                      <strong>{sub.percentage}%</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3>Summary by Student</h3>
          <div className="table-wrap" style={{ marginTop: '0.75rem' }}>
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>P / A / L / PL / E</th>
                  <th>Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {studentSummaries.map((st) => (
                  <tr key={st.id}>
                    <td>
                      <strong>{st.name}</strong>
                    </td>
                    <td>
                      {st.P} / {st.A} / {st.L} / {st.PL} / {st.E}
                    </td>
                    <td className={st.isBelowThreshold ? 'pct-danger' : 'pct-ok'}>
                      {st.percentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
