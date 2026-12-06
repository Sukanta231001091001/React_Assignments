export const INITIAL_STUDENTS = [
  {
    id: 'CSE2026-001',
    name: 'Aarav Sharma',
    department: 'CSE',
    semester: '6',
    section: 'A',
    email: 'aarav.sharma@campus.edu'
  },
  {
    id: 'CSE2026-002',
    name: 'Diya Chatterjee',
    department: 'CSE',
    semester: '6',
    section: 'A',
    email: 'diya.chatterjee@campus.edu'
  },
  {
    id: 'CSE2026-003',
    name: 'Rohan Verma',
    department: 'CSE',
    semester: '6',
    section: 'A',
    email: 'rohan.verma@campus.edu'
  },
  {
    id: 'CSE2026-004',
    name: 'Sneha Nair',
    department: 'CSE',
    semester: '6',
    section: 'A',
    email: 'sneha.nair@campus.edu'
  },
  {
    id: 'CSE2026-005',
    name: 'Kabir Das',
    department: 'CSE',
    semester: '6',
    section: 'B',
    email: 'kabir.das@campus.edu'
  },
  {
    id: 'ECE2026-006',
    name: 'Meera Iyer',
    department: 'ECE',
    semester: '4',
    section: 'A',
    email: 'meera.iyer@campus.edu'
  },
  {
    id: 'IT2026-007',
    name: 'Arjun Roy',
    department: 'IT',
    semester: '6',
    section: 'A',
    email: 'arjun.roy@campus.edu'
  }
];

export const INITIAL_SUBJECTS = [
  { code: 'CS601', name: 'React & State Architecture', semester: '6', department: 'CSE' },
  { code: 'CS602', name: 'Distributed Systems', semester: '6', department: 'CSE' },
  { code: 'CS603', name: 'Database Engineering', semester: '6', department: 'CSE' },
  { code: 'EC401', name: 'Digital Signal Processing', semester: '4', department: 'ECE' },
  { code: 'IT601', name: 'Cloud Native Computing', semester: '6', department: 'IT' }
];

const today = new Date();
const fmt = (offsetDays) => {
  const d = new Date(today);
  d.setDate(d.getDate() - offsetDays);
  return d.toISOString().slice(0, 10);
};

export const INITIAL_ATTENDANCE_RECORDS = [
  { id: 'CSE2026-001__CS601__' + fmt(4), studentId: 'CSE2026-001', subject: 'CS601', date: fmt(4), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-002__CS601__' + fmt(4), studentId: 'CSE2026-002', subject: 'CS601', date: fmt(4), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-003__CS601__' + fmt(4), studentId: 'CSE2026-003', subject: 'CS601', date: fmt(4), status: 'A', semester: '6', section: 'A' },
  { id: 'CSE2026-004__CS601__' + fmt(4), studentId: 'CSE2026-004', subject: 'CS601', date: fmt(4), status: 'PL', semester: '6', section: 'A' },

  { id: 'CSE2026-001__CS601__' + fmt(3), studentId: 'CSE2026-001', subject: 'CS601', date: fmt(3), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-002__CS601__' + fmt(3), studentId: 'CSE2026-002', subject: 'CS601', date: fmt(3), status: 'L', semester: '6', section: 'A' },
  { id: 'CSE2026-003__CS601__' + fmt(3), studentId: 'CSE2026-003', subject: 'CS601', date: fmt(3), status: 'A', semester: '6', section: 'A' },
  { id: 'CSE2026-004__CS601__' + fmt(3), studentId: 'CSE2026-004', subject: 'CS601', date: fmt(3), status: 'E', semester: '6', section: 'A' },

  { id: 'CSE2026-001__CS602__' + fmt(2), studentId: 'CSE2026-001', subject: 'CS602', date: fmt(2), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-002__CS602__' + fmt(2), studentId: 'CSE2026-002', subject: 'CS602', date: fmt(2), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-003__CS602__' + fmt(2), studentId: 'CSE2026-003', subject: 'CS602', date: fmt(2), status: 'A', semester: '6', section: 'A' },
  { id: 'CSE2026-004__CS602__' + fmt(2), studentId: 'CSE2026-004', subject: 'CS602', date: fmt(2), status: 'P', semester: '6', section: 'A' },

  { id: 'CSE2026-001__CS601__' + fmt(1), studentId: 'CSE2026-001', subject: 'CS601', date: fmt(1), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-002__CS601__' + fmt(1), studentId: 'CSE2026-002', subject: 'CS601', date: fmt(1), status: 'P', semester: '6', section: 'A' },
  { id: 'CSE2026-003__CS601__' + fmt(1), studentId: 'CSE2026-003', subject: 'CS601', date: fmt(1), status: 'L', semester: '6', section: 'A' },
  { id: 'CSE2026-004__CS601__' + fmt(1), studentId: 'CSE2026-004', subject: 'CS601', date: fmt(1), status: 'PL', semester: '6', section: 'A' },

  { id: 'CSE2026-005__CS601__' + fmt(1), studentId: 'CSE2026-005', subject: 'CS601', date: fmt(1), status: 'P', semester: '6', section: 'B' },
  { id: 'ECE2026-006__EC401__' + fmt(1), studentId: 'ECE2026-006', subject: 'EC401', date: fmt(1), status: 'P', semester: '4', section: 'A' },
  { id: 'IT2026-007__IT601__' + fmt(1), studentId: 'IT2026-007', subject: 'IT601', date: fmt(1), status: 'A', semester: '6', section: 'A' }
];
