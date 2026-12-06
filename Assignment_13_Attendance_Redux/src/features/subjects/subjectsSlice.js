import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_SUBJECTS } from '../../data/seedAttendanceData';
import { loadFromStorage } from '../../utils/storage';

const savedSubjects = loadFromStorage('rtk_att_subjects', null);

const subjectsSlice = createSlice({
  name: 'subjects',
  initialState: {
    items:
      Array.isArray(savedSubjects) && savedSubjects.length > 0
        ? savedSubjects
        : INITIAL_SUBJECTS
  },
  reducers: {
    addSubject: (state, action) => {
      const sub = action.payload;
      const exists = state.items.some(
        (s) => s.code.toLowerCase() === sub.code.trim().toLowerCase()
      );
      if (!exists) {
        state.items.push({
          code: sub.code.trim().toUpperCase(),
          name: sub.name.trim(),
          semester: String(sub.semester),
          department: sub.department
        });
      }
    },
    deleteSubject: (state, action) => {
      state.items = state.items.filter((s) => s.code !== action.payload);
    }
  }
});

export const { addSubject, deleteSubject } = subjectsSlice.actions;
export const selectAllSubjects = (state) => state.subjects.items;
export default subjectsSlice.reducer;
