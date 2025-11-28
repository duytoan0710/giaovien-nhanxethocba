
export interface Student {
  id: number;
  name: string;
  avatarUrl: string;
  status: 'present' | 'absent' | 'late' | 'permitted';
}

export interface LeaveRequest {
  id: number;
  studentName: string;
  className: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  details: {
    guardianName: string;
    guardianPhone: string;
    date: string;
    fullReason: string;
  };
}

export const students_10A1: Student[] = [
  { id: 1, name: 'Huỳnh Phương Phương', avatarUrl: 'https://i.pravatar.cc/150?u=student1', status: 'present' },
  { id: 2, name: 'Đặng Thị Nga', avatarUrl: 'https://i.pravatar.cc/150?u=student2', status: 'present' },
  { id: 3, name: 'Bùi Thúy Bình', avatarUrl: 'https://i.pravatar.cc/150?u=student3', status: 'present' },
  { id: 4, name: 'Phạm Ngọc Dung', avatarUrl: 'https://i.pravatar.cc/150?u=student4', status: 'present' },
  { id: 5, name: 'Ngô Phương Thảo', avatarUrl: 'https://i.pravatar.cc/150?u=student5', status: 'present' },
  { id: 6, name: 'Đỗ Đức An', avatarUrl: 'https://i.pravatar.cc/150?u=student6', status: 'present' },
  { id: 7, name: 'Lê Minh Cường', avatarUrl: 'https://i.pravatar.cc/150?u=student7', status: 'present' },
  { id: 8, name: 'Hoàng Quốc Bảo', avatarUrl: 'https://i.pravatar.cc/150?u=student8', status: 'present' },
  { id: 9, name: 'Trần Thị Thùy', avatarUrl: 'https://i.pravatar.cc/150?u=student9', status: 'present' },
  { id: 10, name: 'Nguyễn Văn Nam', avatarUrl: 'https://i.pravatar.cc/150?u=student10', status: 'present' },
  { id: 11, name: 'Võ Thị Sáu', avatarUrl: 'https://i.pravatar.cc/150?u=student11', status: 'present' },
  { id: 12, name: 'Hồ Chí Minh', avatarUrl: 'https://i.pravatar.cc/150?u=student12', status: 'present' },
];

export const students_10A2: Student[] = [
    { id: 13, name: 'Nguyễn Thị Kiều', avatarUrl: 'https://i.pravatar.cc/150?u=student13', status: 'present' },
    { id: 14, name: 'Trần Văn Sỹ', avatarUrl: 'https://i.pravatar.cc/150?u=student14', status: 'present' },
    { id: 15, name: 'Lê Thị Mỹ Lệ', avatarUrl: 'https://i.pravatar.cc/150?u=student15', status: 'present' },
];

export const students_11B3: Student[] = [
    { id: 16, name: 'Phan Châu Trinh', avatarUrl: 'https://i.pravatar.cc/150?u=student16', status: 'present' },
    { id: 17, name: 'Ngô Quyền', avatarUrl: 'https://i.pravatar.cc/150?u=student17', status: 'present' },
];

export const students_11B5: Student[] = [
    { id: 18, name: 'Lý Thường Kiệt', avatarUrl: 'https://i.pravatar.cc/150?u=student18', status: 'present' },
    { id: 19, name: 'Trần Hưng Đạo', avatarUrl: 'https://i.pravatar.cc/150?u=student19', status: 'present' },
    { id: 20, name: 'Yết Kiêu', avatarUrl: 'https://i.pravatar.cc/150?u=student20', status: 'present' },
];


export const getStudentsByClass = (className: string): Student[] => {
    switch (className) {
        case '10A1': return students_10A1;
        case '10A2': return students_10A2;
        case '11B3': return students_11B3;
        case '11B5': return students_11B5;
        default: return [];
    }
}

export const leaveRequests: LeaveRequest[] = [
  {
    id: 1,
    studentName: 'Lê Minh Cường',
    className: '10A1',
    reason: 'Bị cảm, sốt. Gia đình cho cháu ở nhà nghỉ...',
    status: 'pending',
    details: {
      guardianName: 'Lê Văn An',
      guardianPhone: '0905123456',
      date: '25/11/2025',
      fullReason: 'Bị cảm, sốt. Gia đình cho cháu ở nhà nghỉ ngơi.',
    }
  },
  {
    id: 2,
    studentName: 'Hoàng Quốc Bảo',
    className: '10A1',
    reason: 'Đi khám răng theo lịch hẹn của bác sĩ.',
    status: 'pending',
    details: {
        guardianName: 'Hoàng Thị Bích',
        guardianPhone: '0905654321',
        date: '26/11/2025',
        fullReason: 'Đi khám răng theo lịch hẹn của bác sĩ.',
    }
  },
];

// Mock data for homeroom teacher's attendance result
export const homeroomAttendanceResult: { studentId: number; status: 'absent' | 'late' | 'permitted' }[] = [
    { studentId: 5, status: 'absent' },
    { studentId: 7, status: 'permitted' },
    { studentId: 14, status: 'late' },
    { studentId: 19, status: 'absent' },
];
