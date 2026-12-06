import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserPlus, Search, Edit3, Trash2, RefreshCw, AlertTriangle, RotateCcw } from 'lucide-react';
import {
  addStudent,
  updateStudent,
  deleteStudent,
  syncStudentsFromApi,
  clearStudentFormError,
  selectStudentsStatus,
  selectStudentsError,
  selectStudentFormError
} from '../features/students/studentsSlice';
import {
  selectFilters,
  setSearchQuery,
  setDepartmentFilter,
  setSemesterFilter,
  setSectionFilter,
  resetStudentFilters
} from '../features/filters/filtersSlice';
import { selectFilteredStudents } from '../store/selectors';

const emptyForm = {
  id: '',
  name: '',
  department: 'CSE',
  semester: '6',
  section: 'A',
  email: ''
};

export default function StudentsManager() {
  const dispatch = useDispatch();
  const students = useSelector(selectFilteredStudents);
  const filters = useSelector(selectFilters);
  const syncStatus = useSelector(selectStudentsStatus);
  const syncError = useSelector(selectStudentsError);
  const formError = useSelector(selectStudentFormError);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id.trim() || !form.name.trim() || !form.email.trim()) return;

    if (editingId) {
      dispatch(updateStudent({ ...form, id: editingId }));
      setEditingId(null);
      setForm(emptyForm);
    } else {
      dispatch(addStudent(form));
      if (!formError) {
        setForm(emptyForm);
      }
    }
  };

  const handleEdit = (student) => {
    dispatch(clearStudentFormError());
    setEditingId(student.id);
    setForm({ ...student });
  };

  const handleCancelEdit = () => {
    dispatch(clearStudentFormError());
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div className="panel-stack">
      <div className="card">
        <div className="card-head">
          <div>
            <h2>
              <UserPlus size={19} /> {editingId ? `Edit Student (${editingId})` : 'Add Student Record'}
            </h2>
            <p className="muted">
              Maintain student ID, name, department, semester, section, and email in Redux Toolkit.
            </p>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className="btn-secondary-sm"
              onClick={() => dispatch(syncStudentsFromApi({ simulateError: false }))}
              disabled={syncStatus === 'loading'}
            >
              <RefreshCw size={14} /> {syncStatus === 'loading' ? 'Syncing...' : 'Sync API Roster'}
            </button>
            <button
              type="button"
              className="btn-danger-outline"
              onClick={() => dispatch(syncStudentsFromApi({ simulateError: true }))}
            >
              Simulate Sync Error
            </button>
          </div>
        </div>

        {syncError && (
          <div className="alert error" style={{ marginBottom: '1rem' }}>
            <AlertTriangle size={16} />
            <span>{syncError}</span>
          </div>
        )}

        {formError && (
          <div className="alert warn" style={{ marginBottom: '1rem' }}>
            <AlertTriangle size={16} />
            <span>{formError}</span>
            <button type="button" onClick={() => dispatch(clearStudentFormError())}>
              Dismiss
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="controls-grid-3">
          <label className="field">
            <span>Student ID</span>
            <input
              type="text"
              placeholder="e.g. CSE2026-010"
              value={form.id}
              disabled={Boolean(editingId)}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              required
            />
          </label>
          <label className="field">
            <span>Full Name</span>
            <input
              type="text"
              placeholder="Student full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>
          <label className="field">
            <span>Email Address</span>
            <input
              type="email"
              placeholder="name@campus.edu"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>
          <label className="field">
            <span>Department</span>
            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="ME">ME</option>
            </select>
          </label>
          <label className="field">
            <span>Semester</span>
            <select
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
            >
              <option value="2">Semester 2</option>
              <option value="4">Semester 4</option>
              <option value="6">Semester 6</option>
              <option value="8">Semester 8</option>
            </select>
          </label>
          <label className="field">
            <span>Section</span>
            <select
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
            >
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
            </select>
          </label>

          <div className="btn-row span-full">
            <button type="submit" className="btn-primary">
              {editingId ? 'Save Changes' : 'Add Student'}
            </button>
            {editingId && (
              <button type="button" className="btn-secondary-sm" onClick={handleCancelEdit}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="filter-bar-row">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search students by ID or name..."
              value={filters.searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
          </div>

          <select
            value={filters.department}
            onChange={(e) => dispatch(setDepartmentFilter(e.target.value))}
          >
            <option value="ALL">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="ME">ME</option>
          </select>

          <select
            value={filters.semester}
            onChange={(e) => dispatch(setSemesterFilter(e.target.value))}
          >
            <option value="ALL">All Semesters</option>
            <option value="2">Sem 2</option>
            <option value="4">Sem 4</option>
            <option value="6">Sem 6</option>
            <option value="8">Sem 8</option>
          </select>

          <select
            value={filters.section}
            onChange={(e) => dispatch(setSectionFilter(e.target.value))}
          >
            <option value="ALL">All Sections</option>
            <option value="A">Sec A</option>
            <option value="B">Sec B</option>
            <option value="C">Sec C</option>
          </select>

          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() => dispatch(resetStudentFilters())}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>

        <div className="table-wrap" style={{ marginTop: '1rem' }}>
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-cell">
                    No student records match your search or filters.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <code>{student.id}</code>
                    </td>
                    <td>
                      <strong>{student.name}</strong>
                    </td>
                    <td>{student.department}</td>
                    <td>Sem {student.semester}</td>
                    <td>{student.section}</td>
                    <td>{student.email}</td>
                    <td>
                      <div className="btn-row">
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => handleEdit(student)}
                          title="Edit student"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon danger"
                          onClick={() => dispatch(deleteStudent(student.id))}
                          title="Delete student"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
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
