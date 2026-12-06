import { createSelector } from '@reduxjs/toolkit';
import { selectAllStudents } from '../features/students/studentsSlice';
import { selectAllAttendanceRecords } from '../features/attendance/attendanceSlice';
import { selectAllSubjects } from '../features/subjects/subjectsSlice';
import { selectFilters } from '../features/filters/filtersSlice';

export const ATTENDANCE_STATUSES = [
  { code: 'P', label: 'Present', countsAsAttended: true },
  { code: 'A', label: 'Absent', countsAsAttended: false },
  { code: 'L', label: 'Late', countsAsAttended: true },
  { code: 'PL', label: 'Internship Placed', countsAsAttended: true },
  { code: 'E', label: 'Official Engagement', countsAsAttended: true }
];

export const isAttendedStatus = (status) => status !== 'A';

export const selectFilteredStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) => {
    const q = filters.searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchesSearch =
        !q || s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
      const matchesDept = filters.department === 'ALL' || s.department === filters.department;
      const matchesSem = filters.semester === 'ALL' || String(s.semester) === String(filters.semester);
      const matchesSec = filters.section === 'ALL' || s.section === filters.section;
      return matchesSearch && matchesDept && matchesSem && matchesSec;
    });
  }
);

export const selectClassStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) =>
    students.filter(
      (s) =>
        (filters.sessionSemester === 'ALL' ||
          String(s.semester) === String(filters.sessionSemester)) &&
        (filters.sessionSection === 'ALL' || s.section === filters.sessionSection)
    )
);

export const selectSessionAttendanceMap = createSelector(
  [selectAllAttendanceRecords, selectFilters],
  (records, filters) => {
    const map = {};
    for (const r of records) {
      if (r.subject === filters.sessionSubject && r.date === filters.sessionDate) {
        map[r.studentId] = r;
      }
    }
    return map;
  }
);

export const selectOverallAttendanceStats = createSelector(
  [selectAllStudents, selectAllAttendanceRecords],
  (students, records) => {
    const counts = { P: 0, A: 0, L: 0, PL: 0, E: 0 };
    for (const r of records) {
      if (counts[r.status] !== undefined) {
        counts[r.status] += 1;
      }
    }
    const totalEntries = records.length;
    const attendedEntries = counts.P + counts.L + counts.PL + counts.E;
    const averageAttendanceRate =
      totalEntries > 0 ? Number(((attendedEntries / totalEntries) * 100).toFixed(1)) : 0;

    return {
      totalStudents: students.length,
      totalEntries,
      presentCount: counts.P,
      absentCount: counts.A,
      lateCount: counts.L,
      internshipCount: counts.PL,
      engagementCount: counts.E,
      averageAttendanceRate
    };
  }
);

export const selectStudentAttendanceSummaries = createSelector(
  [selectAllStudents, selectAllAttendanceRecords, selectFilters],
  (students, records, filters) => {
    const threshold = filters.thresholdPercent;

    return students.map((student) => {
      const studentRecords = records.filter((r) => r.studentId === student.id);
      const counts = { P: 0, A: 0, L: 0, PL: 0, E: 0 };
      for (const r of studentRecords) {
        if (counts[r.status] !== undefined) counts[r.status] += 1;
      }
      const totalClasses = studentRecords.length;
      const attendedClasses = counts.P + counts.L + counts.PL + counts.E;
      const percentage =
        totalClasses > 0 ? Number(((attendedClasses / totalClasses) * 100).toFixed(1)) : 0;

      return {
        ...student,
        totalClasses,
        attendedClasses,
        ...counts,
        percentage,
        isBelowThreshold: totalClasses > 0 && percentage < threshold
      };
    });
  }
);

export const selectBelowThresholdStudents = createSelector(
  [selectStudentAttendanceSummaries],
  (summaries) =>
    summaries
      .filter((s) => s.isBelowThreshold)
      .sort((a, b) => a.percentage - b.percentage)
);

export const selectSubjectSummaries = createSelector(
  [selectAllSubjects, selectAllAttendanceRecords],
  (subjects, records) =>
    subjects.map((sub) => {
      const subRecords = records.filter((r) => r.subject === sub.code);
      const total = subRecords.length;
      const attended = subRecords.filter((r) => isAttendedStatus(r.status)).length;
      const absent = total - attended;
      const late = subRecords.filter((r) => r.status === 'L').length;
      const percentage = total > 0 ? Number(((attended / total) * 100).toFixed(1)) : 0;

      return {
        ...sub,
        total,
        attended,
        absent,
        late,
        percentage
      };
    })
);

export const selectDateSummaries = createSelector([selectAllAttendanceRecords], (records) => {
  const byDate = {};
  for (const r of records) {
    if (!byDate[r.date]) {
      byDate[r.date] = { date: r.date, total: 0, P: 0, A: 0, L: 0, PL: 0, E: 0 };
    }
    byDate[r.date].total += 1;
    if (byDate[r.date][r.status] !== undefined) {
      byDate[r.date][r.status] += 1;
    }
  }
  return Object.values(byDate)
    .map((entry) => {
      const attended = entry.P + entry.L + entry.PL + entry.E;
      return {
        ...entry,
        attended,
        percentage: entry.total > 0 ? Number(((attended / entry.total) * 100).toFixed(1)) : 0
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
});

export const selectFilteredReportRecords = createSelector(
  [selectAllAttendanceRecords, selectAllStudents, selectFilters],
  (records, students, filters) => {
    const studentMap = new Map(students.map((s) => [s.id, s]));

    return records
      .filter((r) => {
        if (filters.reportStudentId !== 'ALL' && r.studentId !== filters.reportStudentId) {
          return false;
        }
        if (filters.reportSubject !== 'ALL' && r.subject !== filters.reportSubject) {
          return false;
        }
        if (
          filters.reportSemester !== 'ALL' &&
          String(r.semester) !== String(filters.reportSemester)
        ) {
          return false;
        }
        if (filters.startDate && r.date < filters.startDate) {
          return false;
        }
        if (filters.endDate && r.date > filters.endDate) {
          return false;
        }
        return true;
      })
      .map((r) => {
        const student = studentMap.get(r.studentId);
        return {
          ...r,
          studentName: student?.name || r.studentId,
          department: student?.department || '—'
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }
);

export const selectAggregatedReports = createSelector(
  [selectFilteredReportRecords, selectFilters],
  (records, filters) => {
    const groups = {};
    for (const r of records) {
      const key = filters.reportMode === 'monthly' ? r.date.slice(0, 7) : r.date;
      if (!groups[key]) {
        groups[key] = { period: key, total: 0, P: 0, A: 0, L: 0, PL: 0, E: 0 };
      }
      groups[key].total += 1;
      if (groups[key][r.status] !== undefined) {
        groups[key][r.status] += 1;
      }
    }

    return Object.values(groups)
      .map((g) => {
        const attended = g.P + g.L + g.PL + g.E;
        return {
          ...g,
          attended,
          percentage: g.total > 0 ? Number(((attended / g.total) * 100).toFixed(1)) : 0
        };
      })
      .sort((a, b) => b.period.localeCompare(a.period));
  }
);
