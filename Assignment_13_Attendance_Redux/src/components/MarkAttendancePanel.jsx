import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CalendarCheck, Save, AlertTriangle, CheckCircle, WifiOff, RefreshCw } from 'lucide-react';
import {
  selectFilters,
  setSessionDate,
  setSessionSubject,
  setSessionSemester,
  setSessionSection
} from '../features/filters/filtersSlice';
import { selectAllSubjects } from '../features/subjects/subjectsSlice';
import {
  ATTENDANCE_STATUSES,
  selectClassStudents,
  selectSessionAttendanceMap
} from '../store/selectors';
import {
  markAttendance,
  updateAttendanceRecord,
  saveAttendanceBatch,
  clearDuplicateWarning,
  selectAttendanceSyncState
} from '../features/attendance/attendanceSlice';

export default function MarkAttendancePanel() {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const subjects = useSelector(selectAllSubjects);
  const classStudents = useSelector(selectClassStudents);
  const sessionMap = useSelector(selectSessionAttendanceMap);
  const syncState = useSelector(selectAttendanceSyncState);

  const [draftStatuses, setDraftStatuses] = useState({});

  const getEffectiveStatus = (studentId) =>
    draftStatuses[studentId] || sessionMap[studentId]?.status || 'P';

  const handleStatusSelect = (studentId, status) => {
    setDraftStatuses((prev) => ({ ...prev, [studentId]: status }));
    if (sessionMap[studentId]) {
      dispatch(
        updateAttendanceRecord({
          studentId,
          subject: filters.sessionSubject,
          date: filters.sessionDate,
          status
        })
      );
    }
  };

  const handleMarkSingleStrict = (student) => {
    dispatch(
      markAttendance({
        studentId: student.id,
        subject: filters.sessionSubject,
        date: filters.sessionDate,
        status: getEffectiveStatus(student.id),
        semester: student.semester,
        section: student.section
      })
    );
  };

  const handleSaveClassBatch = (simulateError = false) => {
    const entries = classStudents.map((student) => ({
      studentId: student.id,
      subject: filters.sessionSubject,
      date: filters.sessionDate,
      status: getEffectiveStatus(student.id),
      semester: student.semester,
      section: student.section
    }));
    dispatch(saveAttendanceBatch({ entries, simulateError }));
  };

  return (
    <div className="panel-stack">
      <div className="card">
        <div className="card-head">
          <div>
            <h2>
              <CalendarCheck size={19} /> Mark & Update Class Attendance
            </h2>
            <p className="muted">
              Select Date, Subject, Semester, and Section. Duplicate entries for the same student,
              subject, and date are strictly prevented in Redux.
            </p>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn-primary"
              disabled={syncState.status === 'loading' || classStudents.length === 0}
              onClick={() => handleSaveClassBatch(false)}
            >
              <Save size={15} />
              {syncState.status === 'loading' ? 'Saving...' : 'Save Session via Async Thunk'}
            </button>
            <button
              type="button"
              className="btn-danger-outline"
              onClick={() => handleSaveClassBatch(true)}
            >
              <WifiOff size={15} /> Simulate Save Error
            </button>
          </div>
        </div>

        <div className="controls-grid-4">
          <label className="field">
            <span>Date</span>
            <input
              type="date"
              value={filters.sessionDate}
              onChange={(e) => dispatch(setSessionDate(e.target.value))}
            />
          </label>

          <label className="field">
            <span>Subject</span>
            <select
              value={filters.sessionSubject}
              onChange={(e) => dispatch(setSessionSubject(e.target.value))}
            >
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
              value={filters.sessionSemester}
              onChange={(e) => dispatch(setSessionSemester(e.target.value))}
            >
              <option value="ALL">All Semesters</option>
              <option value="2">Semester 2</option>
              <option value="4">Semester 4</option>
              <option value="6">Semester 6</option>
              <option value="8">Semester 8</option>
            </select>
          </label>

          <label className="field">
            <span>Section</span>
            <select
              value={filters.sessionSection}
              onChange={(e) => dispatch(setSessionSection(e.target.value))}
            >
              <option value="ALL">All Sections</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </label>
        </div>

        {syncState.duplicateWarning && (
          <div className="alert warn">
            <AlertTriangle size={17} />
            <span>{syncState.duplicateWarning}</span>
            <button type="button" onClick={() => dispatch(clearDuplicateWarning())}>
              Dismiss
            </button>
          </div>
        )}

        {syncState.status === 'failed' && syncState.error && (
          <div className="alert error">
            <AlertTriangle size={17} />
            <span>{syncState.error}</span>
            <button type="button" onClick={() => handleSaveClassBatch(false)}>
              <RefreshCw size={13} /> Retry
            </button>
          </div>
        )}

        {syncState.status === 'succeeded' && syncState.lastSavedAt && (
          <div className="alert success">
            <CheckCircle size={17} />
            <span>
              Attendance saved centrally in Redux Toolkit at{' '}
              {new Date(syncState.lastSavedAt).toLocaleTimeString()}.
            </span>
          </div>
        )}
      </div>

      <div className="card">
        <div className="table-header-row">
          <h3>Registered Students ({classStudents.length})</h3>
          <div className="legend-row">
            {ATTENDANCE_STATUSES.map((s) => (
              <span key={s.code} className={`status-badge code-${s.code}`}>
                {s.code}: {s.label}
              </span>
            ))}
          </div>
        </div>

        {classStudents.length === 0 ? (
          <div className="empty-box">
            No students registered for Semester {filters.sessionSemester} · Section{' '}
            {filters.sessionSection}. Change class filters or add students in the Students tab.
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Dept / Sem / Sec</th>
                  <th>Recorded Status</th>
                  <th>Mark / Update Status</th>
                  <th>Strict Add</th>
                </tr>
              </thead>
              <tbody>
                {classStudents.map((student) => {
                  const existing = sessionMap[student.id];
                  const activeCode = getEffectiveStatus(student.id);
                  return (
                    <tr key={student.id}>
                      <td>
                        <code>{student.id}</code>
                      </td>
                      <td>
                        <strong>{student.name}</strong>
                      </td>
                      <td>
                        {student.department} · Sem {student.semester} · {student.section}
                      </td>
                      <td>
                        {existing ? (
                          <span className={`status-badge code-${existing.status}`}>
                            Saved: {existing.status}
                          </span>
                        ) : (
                          <span className="muted">Not Marked</span>
                        )}
                      </td>
                      <td>
                        <div className="status-pill-group">
                          {ATTENDANCE_STATUSES.map((st) => (
                            <button
                              key={st.code}
                              type="button"
                              className={`status-btn ${
                                activeCode === st.code ? `active code-${st.code}` : ''
                              }`}
                              onClick={() => handleStatusSelect(student.id, st.code)}
                              title={st.label}
                            >
                              {st.code}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-secondary-sm"
                          onClick={() => handleMarkSingleStrict(student)}
                        >
                          {existing ? 'Test Duplicate Guard' : 'Mark Entry'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
