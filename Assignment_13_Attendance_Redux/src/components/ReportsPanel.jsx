import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Download, FileSpreadsheet, RotateCcw, Trash2 } from 'lucide-react';
import {
  selectFilters,
  setReportStudentId,
  setReportSubject,
  setReportSemester,
  setStartDate,
  setEndDate,
  setReportMode,
  resetReportFilters
} from '../features/filters/filtersSlice';
import { selectAllStudents } from '../features/students/studentsSlice';
import { selectAllSubjects } from '../features/subjects/subjectsSlice';
import { deleteAttendanceRecord } from '../features/attendance/attendanceSlice';
import {
  selectFilteredReportRecords,
  selectAggregatedReports,
  selectDateSummaries
} from '../store/selectors';
import { exportRowsToCsv } from '../utils/csvExport';

export default function ReportsPanel() {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const students = useSelector(selectAllStudents);
  const subjects = useSelector(selectAllSubjects);
  const detailedRecords = useSelector(selectFilteredReportRecords);
  const aggregatedReports = useSelector(selectAggregatedReports);
  const dateSummaries = useSelector(selectDateSummaries);

  const handleExportAggregatedCsv = () => {
    exportRowsToCsv(
      `attendance-${filters.reportMode}-report.csv`,
      ['Period', 'Total Records', 'Attended', 'Present (P)', 'Absent (A)', 'Late (L)', 'Internship (PL)', 'Engagement (E)', 'Attendance %'],
      aggregatedReports.map((row) => [
        row.period,
        row.total,
        row.attended,
        row.P,
        row.A,
        row.L,
        row.PL,
        row.E,
        `${row.percentage}%`
      ])
    );
  };

  const handleExportDetailedCsv = () => {
    exportRowsToCsv(
      'attendance-detailed-records.csv',
      ['Date', 'Student ID', 'Student Name', 'Department', 'Semester', 'Section', 'Subject', 'Status'],
      detailedRecords.map((r) => [
        r.date,
        r.studentId,
        r.studentName,
        r.department,
        r.semester,
        r.section,
        r.subject,
        r.status
      ])
    );
  };

  return (
    <div className="panel-stack">
      <div className="card">
        <div className="card-head">
          <div>
            <h2>
              <FileSpreadsheet size={19} /> Daily & Monthly Attendance Reports
            </h2>
            <p className="muted">
              Filter by student, subject, semester, and date range, then export directly to CSV.
            </p>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className={filters.reportMode === 'daily' ? 'btn-primary' : 'btn-secondary-sm'}
              onClick={() => dispatch(setReportMode('daily'))}
            >
              Daily Report
            </button>
            <button
              type="button"
              className={filters.reportMode === 'monthly' ? 'btn-primary' : 'btn-secondary-sm'}
              onClick={() => dispatch(setReportMode('monthly'))}
            >
              Monthly Report
            </button>
            <button type="button" className="btn-emerald" onClick={handleExportAggregatedCsv}>
              <Download size={15} /> Export Summary CSV
            </button>
            <button type="button" className="btn-secondary-sm" onClick={handleExportDetailedCsv}>
              <Download size={15} /> Export Detailed CSV
            </button>
          </div>
        </div>

        <div className="controls-grid-5">
          <label className="field">
            <span>Student</span>
            <select
              value={filters.reportStudentId}
              onChange={(e) => dispatch(setReportStudentId(e.target.value))}
            >
              <option value="ALL">All Students</option>
              {students.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.id})
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Subject</span>
            <select
              value={filters.reportSubject}
              onChange={(e) => dispatch(setReportSubject(e.target.value))}
            >
              <option value="ALL">All Subjects</option>
              {subjects.map((sub) => (
                <option key={sub.code} value={sub.code}>
                  {sub.code} — {sub.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Semester</span>
            <select
              value={filters.reportSemester}
              onChange={(e) => dispatch(setReportSemester(e.target.value))}
            >
              <option value="ALL">All Semesters</option>
              <option value="2">Semester 2</option>
              <option value="4">Semester 4</option>
              <option value="6">Semester 6</option>
              <option value="8">Semester 8</option>
            </select>
          </label>

          <label className="field">
            <span>From Date</span>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => dispatch(setStartDate(e.target.value))}
            />
          </label>

          <label className="field">
            <span>To Date</span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => dispatch(setEndDate(e.target.value))}
            />
          </label>
        </div>

        <div style={{ marginTop: '0.75rem' }}>
          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() => dispatch(resetReportFilters())}
          >
            <RotateCcw size={14} /> Clear Report Filters
          </button>
        </div>
      </div>

      <div className="summaries-grid">
        <div className="card">
          <h3>
            {filters.reportMode === 'monthly' ? 'Monthly' : 'Daily'} Summary (
            {aggregatedReports.length})
          </h3>
          <div className="table-wrap" style={{ marginTop: '0.75rem' }}>
            <table>
              <thead>
                <tr>
                  <th>{filters.reportMode === 'monthly' ? 'Month' : 'Date'}</th>
                  <th>Total</th>
                  <th>P</th>
                  <th>A</th>
                  <th>L</th>
                  <th>PL</th>
                  <th>E</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {aggregatedReports.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="empty-cell">
                      No report records match the selected filters.
                    </td>
                  </tr>
                ) : (
                  aggregatedReports.map((row) => (
                    <tr key={row.period}>
                      <td>
                        <strong>{row.period}</strong>
                      </td>
                      <td>{row.total}</td>
                      <td>{row.P}</td>
                      <td>{row.A}</td>
                      <td>{row.L}</td>
                      <td>{row.PL}</td>
                      <td>{row.E}</td>
                      <td>
                        <strong>{row.percentage}%</strong>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3>Summary by Date (All Records: {dateSummaries.length} days)</h3>
          <div className="table-wrap" style={{ marginTop: '0.75rem' }}>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Attended / Total</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                {dateSummaries.map((d) => (
                  <tr key={d.date}>
                    <td>{d.date}</td>
                    <td>
                      {d.attended} / {d.total}
                    </td>
                    <td>
                      <strong>{d.percentage}%</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Filtered Attendance Log ({detailedRecords.length} entries)</h3>
        <div className="table-wrap" style={{ marginTop: '0.75rem' }}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Student</th>
                <th>Subject</th>
                <th>Semester / Sec</th>
                <th>Status</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {detailedRecords.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-cell">
                    No attendance logs match your filters.
                  </td>
                </tr>
              ) : (
                detailedRecords.map((rec) => (
                  <tr key={rec.id}>
                    <td>{rec.date}</td>
                    <td>
                      <strong>{rec.studentName}</strong> <code>({rec.studentId})</code>
                    </td>
                    <td>{rec.subject}</td>
                    <td>
                      Sem {rec.semester} · {rec.section}
                    </td>
                    <td>
                      <span className={`status-badge code-${rec.status}`}>{rec.status}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-icon danger"
                        onClick={() => dispatch(deleteAttendanceRecord(rec.id))}
                        title="Delete record"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
