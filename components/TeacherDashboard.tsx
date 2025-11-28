
import React, { useState } from 'react';
import {
  XMarkIcon,
  StarIcon,
  ClipboardDocumentListIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  ComputerDesktopIcon,
  CheckBadgeIcon,
  PresentationChartLineIcon,
  PencilSquareIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  UsersIcon,
  ClipboardDocumentCheckIcon,
} from './Icons';
import AttendanceMainScreen from './attendance/AttendanceMainScreen';
import ManualAttendanceScreen from './attendance/ManualAttendanceScreen';
import CameraAiResultScreen from './attendance/CameraAiResultScreen';
import AttendanceHistoryScreen from './attendance/AttendanceHistoryScreen';
import SubjectAttendanceScreen from './attendance/SubjectAttendanceScreen';
import StudentReportCommentScreen from './comments/StudentReportCommentScreen';

interface TeacherDashboardProps {
  onGoBack: () => void;
}

const teacherData = {
  name: 'Nguyễn Thị Lan Anh',
  subject: 'Giáo viên bộ môn Ngữ Văn',
  avatarUrl: 'https://i.pravatar.cc/150?u=teacher_avatar',
  homeroom: '10A1',
  taughtClasses: ['10A1', '10A2', '11B3', '11B5', '12C1', '12C2'],
};

const preparationTasks = [
  { id: 'schedule', label: 'Thời khóa biểu', icon: CalendarDaysIcon, color: 'bg-rose-100 text-rose-600' },
  { id: 'lesson_plan', label: 'Lịch báo giảng', icon: DocumentTextIcon, color: 'bg-rose-100 text-rose-600' },
  { id: 'lms', label: 'Kế hoạch bài dạy', icon: ComputerDesktopIcon, color: 'bg-rose-100 text-rose-600' },
];

const teachingTasks = [
  { id: 'attendance', label: 'Điểm danh', icon: CheckBadgeIcon, color: 'bg-green-100 text-green-600' },
  { id: 'lecture', label: 'Dạy học', icon: PresentationChartLineIcon, color: 'bg-green-100 text-green-600' },
  { id: 'grading', label: 'Kiểm tra', icon: PencilSquareIcon, color: 'bg-green-100 text-green-600' },
  { id: 'communication', label: 'Sổ liên lạc', icon: ChatBubbleLeftRightIcon, color: 'bg-green-100 text-green-600' },
];

const assessmentTasks = [
  { id: 'enter_grades', label: 'Nhập điểm', icon: ChartBarIcon, color: 'bg-indigo-100 text-indigo-600' },
  { id: 'comments', label: 'Viết nhận xét', icon: ClipboardDocumentCheckIcon, color: 'bg-indigo-100 text-indigo-600' },
  { id: 'meetings', label: 'Họp chuyên môn', icon: UsersIcon, color: 'bg-indigo-100 text-indigo-600' },
];

const FunctionalIconButton: React.FC<{
    icon: React.FC<{className?: string}>;
    label: string;
    color: string;
    onClick: () => void;
}> = ({ icon: Icon, label, color, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center space-y-2 group">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${color}`}>
            <Icon className="h-8 w-8" />
        </div>
        <div className="h-10 w-full flex items-center justify-center">
            <p className="text-xs font-semibold text-slate-600 text-center leading-tight">{label}</p>
        </div>
    </button>
);


const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onGoBack }) => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedSubjectClass, setSelectedSubjectClass] = useState<string | null>(null);

  const handleNavClick = (view: string) => {
    if (view === 'attendance') {
      setCurrentView('attendanceMain');
    }
    if (view === 'comments') {
      setCurrentView('studentReportComment');
    }
    // Handle other views if needed
  };
  
  const handleAttendanceNavigation = (view: 'manual' | 'camera' | 'history') => {
    if (view === 'manual') setCurrentView('attendanceManual');
    if (view === 'camera') setCurrentView('attendanceCamera');
    if (view === 'history') setCurrentView('attendanceHistory');
  };

  const handleSubjectAttendClick = (className: string) => {
    setSelectedSubjectClass(className);
    setCurrentView('subjectAttendance');
  };

  const renderView = () => {
    switch (currentView) {
      case 'attendanceMain':
        return <AttendanceMainScreen onBack={() => setCurrentView('dashboard')} onNavigate={handleAttendanceNavigation} onSubjectAttendClick={handleSubjectAttendClick} />;
      case 'attendanceManual':
        return <ManualAttendanceScreen onBack={() => setCurrentView('attendanceMain')} />;
      case 'attendanceCamera':
        return <CameraAiResultScreen onBack={() => setCurrentView('attendanceMain')} />;
      case 'attendanceHistory':
        return <AttendanceHistoryScreen onBack={() => setCurrentView('attendanceMain')} />;
      case 'subjectAttendance':
        return <SubjectAttendanceScreen onBack={() => setCurrentView('attendanceMain')} className={selectedSubjectClass!} />;
      case 'studentReportComment':
        return <StudentReportCommentScreen onBack={() => setCurrentView('dashboard')} />;
      case 'dashboard':
      default:
        return (
          <div className="w-full h-full flex flex-col bg-slate-50 text-slate-800">
            <header className="sticky top-0 z-10 p-4 flex justify-between items-center bg-white/80 backdrop-blur-lg border-b border-slate-200">
              <div className="flex items-center space-x-3">
                <img src={teacherData.avatarUrl} alt="Avatar" className="h-12 w-12 rounded-full border-2 border-white shadow-sm" />
                <div>
                  <h1 className="text-lg font-bold text-slate-900">{teacherData.name}</h1>
                  <p className="text-xs text-slate-500">{teacherData.subject}</p>
                </div>
              </div>
              <button
                onClick={onGoBack}
                className="h-8 w-8 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
                aria-label="Quay lại"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </header>
            
            <main className="flex-grow p-4 space-y-4">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                    <div className="flex items-center space-x-2">
                        <StarIcon className="h-5 w-5 text-indigo-500" />
                        <h3 className="text-sm font-semibold text-slate-500">Lớp chủ nhiệm</h3>
                    </div>
                    <div className="mt-1.5 text-2xl font-bold text-slate-800">
                        {teacherData.homeroom}
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                    <div className="flex items-center space-x-2">
                        <ClipboardDocumentListIcon className="h-5 w-5 text-indigo-500" />
                        <h3 className="text-sm font-semibold text-slate-500">Lớp giảng dạy</h3>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {teacherData.taughtClasses.map(className => (
                            <span key={className} className="px-3 py-1 text-sm font-bold text-indigo-800 bg-indigo-100 rounded-lg">
                                {className}
                            </span>
                        ))}
                    </div>
                </div>
              </div>
      
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                  <h2 className="text-xl font-bold text-slate-800 mb-4">Bảng điều khiển nghiệp vụ</h2>
      
                  <div className="space-y-6">
                    <div className="bg-rose-50 p-3 rounded-lg">
                        <h3 className="text-sm font-bold uppercase text-rose-500 tracking-wider mb-3">Chuẩn bị Giảng dạy</h3>
                        <div className="grid grid-cols-4 gap-3 items-start">
                            {preparationTasks.map(task => <FunctionalIconButton key={task.id} {...task} onClick={() => handleNavClick(task.id)} />)}
                        </div>
                    </div>
      
                    <div className="bg-green-50 p-3 rounded-lg">
                        <h3 className="text-sm font-bold uppercase text-green-500 tracking-wider mb-3">Giảng dạy & Tương tác</h3>
                         <div className="grid grid-cols-4 gap-3 items-start">
                            {teachingTasks.map(task => <FunctionalIconButton key={task.id} {...task} onClick={() => handleNavClick(task.id)} />)}
                        </div>
                    </div>
      
                    <div className="bg-indigo-50 p-3 rounded-lg">
                        <h3 className="text-sm font-bold uppercase text-indigo-500 tracking-wider mb-3">Đánh giá & Báo cáo</h3>
                         <div className="grid grid-cols-4 gap-3 items-start">
                            {assessmentTasks.map(task => <FunctionalIconButton key={task.id} {...task} onClick={() => handleNavClick(task.id)} />)}
                        </div>
                    </div>
                  </div>
              </div>
            </main>
          </div>
        );
    }
  };

  return <>{renderView()}</>;
};

export default TeacherDashboard;