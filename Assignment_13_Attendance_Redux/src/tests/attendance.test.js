import { describe, it, expect } from 'vitest';
import { createAttendanceStore } from '../store/store';
import {
  addStudent,
  updateStudent,
  deleteStudent,
  syncStudentsFromApi
} from '../features/students/studentsSlice';
import {
  markAttendance,
  updateAttendanceRecord,
  saveAttendanceBatch
} from '../features/attendance/attendanceSlice';
import {
  setSearchQuery,
  setDepartmentFilter,
  setThresholdPercent,
  setReportStudentId,
  setReportMode
} from '../features/filters/filtersSlice';
import {
  selectFilteredStudents,
  selectStudentAttendanceSummaries,
  selectBelowThresholdStudents,
  selectAggregatedReports
} from '../store/selectors';

describe('Assignment 13 — Student Attendance Redux Toolkit Store, Selectors & Calculations', () => {
  it('supports adding, editing, searching, filtering, and deleting students', () => {
    const store = createAttendanceStore();
    const initialCount = store.getState().students.items.length;

    store.dispatch(
      addStudent({
        id: 'CSE2026-099',
        name: 'Vikram Sen',
        department: 'CSE',
        semester: '6',
        section: 'A',
        email: 'vikram@campus.edu'
      })
    );
    expect(store.getState().students.items.length).toBe(initialCount + 1);

    store.dispatch(updateStudent({ id: 'CSE2026-099', name: 'Vikram K. Sen' }));
    store.dispatch(setSearchQuery('Vikram K.'));
    store.dispatch(setDepartmentFilter('CSE'));

    const filtered = selectFilteredStudents(store.getState());
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe('Vikram K. Sen');

    store.dispatch(deleteStudent('CSE2026-099'));
    expect(store.getState().students.items.length).toBe(initialCount);
  });

  it('prevents duplicate attendance entries for same student, subject, and date, while allowing explicit updates', () => {
    const store = createAttendanceStore();
    const testDate = '2026-12-06';

    store.dispatch(
      markAttendance({
        studentId: 'CSE2026-001',
        subject: 'CS601',
        date: testDate,
        status: 'P',
        semester: '6',
        section: 'A'
      })
    );
    const countAfterFirst = store.getState().attendance.records.length;

    // Attempt duplicate insert
    store.dispatch(
      markAttendance({
        studentId: 'CSE2026-001',
        subject: 'CS601',
        date: testDate,
        status: 'A',
        semester: '6',
        section: 'A'
      })
    );
    expect(store.getState().attendance.records.length).toBe(countAfterFirst);
    expect(store.getState().attendance.duplicateWarning).toContain('Duplicate blocked');

    // Explicit update succeeds
    store.dispatch(
      updateAttendanceRecord({
        studentId: 'CSE2026-001',
        subject: 'CS601',
        date: testDate,
        status: 'PL'
      })
    );
    const updated = store
      .getState()
      .attendance.records.find(
        (r) => r.studentId === 'CSE2026-001' && r.subject === 'CS601' && r.date === testDate
      );
    expect(updated.status).toBe('PL');
  });

  it('calculates attendance percentages and flags students below configurable threshold', () => {
    const store = createAttendanceStore();
    store.dispatch(setThresholdPercent(45));

    const summaries = selectStudentAttendanceSummaries(store.getState());
    const rohan = summaries.find((s) => s.id === 'CSE2026-003');
    // Rohan has 3 A and 1 L out of 4 seed records -> 25% < 45%
    expect(rohan.percentage).toBe(25);
    expect(rohan.isBelowThreshold).toBe(true);

    const flagged = selectBelowThresholdStudents(store.getState());
    expect(flagged.some((s) => s.id === 'CSE2026-003')).toBe(true);
  });

  it('handles async batch save, error state via extraReducers, monthly report aggregation, and middleware logging', async () => {
    const store = createAttendanceStore();

    await store.dispatch(syncStudentsFromApi({ simulateError: true }));
    expect(store.getState().students.status).toBe('failed');

    await store.dispatch(
      saveAttendanceBatch({
        entries: [
          {
            studentId: 'CSE2026-002',
            subject: 'CS603',
            date: '2026-12-06',
            status: 'E',
            semester: '6',
            section: 'A'
          }
        ]
      })
    );
    expect(store.getState().attendance.syncStatus).toBe('succeeded');

    store.dispatch(setReportStudentId('CSE2026-002'));
    store.dispatch(setReportMode('monthly'));
    const monthly = selectAggregatedReports(store.getState());
    expect(monthly.length).toBeGreaterThan(0);
    expect(store.getState().analytics.totalActions).toBeGreaterThan(0);
  });
});
