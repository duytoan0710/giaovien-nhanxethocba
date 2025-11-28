
import React, { useState } from 'react';
import { leaveRequests as initialLeaveRequests } from '../../data/attendanceData';
import { type LeaveRequest } from '../../data/attendanceData';
import { CalendarIcon, ArrowLeftIcon } from '../Icons';
import LeaveRequestModal from './LeaveRequestModal';

interface AttendanceMainScreenProps {
  onBack: () => void;
  onNavigate: (view: 'manual' | 'camera' | 'history') => void;
  onSubjectAttendClick: (className: string) => void;
}

const subjectClasses = [
  { id: 1, name: '10A2', period: 'Tiết 1-2' },
  { id: 2, name: '11B3', period: 'Tiết 3' },
  { id: 3, name: '11B5', period: 'Tiết 4' },
];

const AttendanceMainScreen: React.FC<AttendanceMainScreenProps> = ({ onBack, onNavigate, onSubjectAttendClick }) => {
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests);
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  
  const pendingRequests = leaveRequests.filter(r => r.status === 'pending');

  const handleApprove = (id: number) => {
    setLeaveRequests(requests => requests.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    setSelectedRequest(null);
  };
  
  const handleReject = (id: number) => {
    setLeaveRequests(requests => requests.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    setSelectedRequest(null);
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-10 p-4 flex items-center space-x-4 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full flex-shrink-0">
            <ArrowLeftIcon className="h-5 w-5" />
            <span className="sr-only">Quay lại</span>
        </button>
        <div className="min-w-0">
            <h1 className="text-lg font-bold text-slate-800 truncate">Điểm danh thông minh</h1>
            <p className="text-xs text-slate-500 truncate">GV: Liễu Như Yên - CN lớp: 10A1</p>
        </div>
      </header>

      <main className="flex-grow p-4 space-y-6">
        <div>
          <div className="flex justify-between items-center px-2">
            <div className="flex items-center space-x-2 text-sm font-semibold text-slate-600">
              <CalendarIcon className="h-5 w-5" />
              <span>Ngày: 26. 11. 2025</span>
            </div>
            <div className="flex space-x-2 text-xs font-bold">
              <button className="px-3 py-1.5 bg-teal-100 text-teal-700 border border-teal-200 rounded-md hover:bg-teal-200 transition-colors">Báo cáo tháng</button>
              <button className="px-3 py-1.5 bg-teal-100 text-teal-700 border border-teal-200 rounded-md hover:bg-teal-200 transition-colors">Báo cáo năm</button>
            </div>
          </div>
          <h4 className="mt-4 text-sm font-bold text-slate-600 px-2 uppercase tracking-wider">ĐIỂM DANH LỚP CHỦ NHIỆM</h4>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
            <div className="relative p-4 rounded-2xl shadow-lg bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-b-4 border-indigo-800/80 active:translate-y-0.5 active:border-b-2 transition-transform duration-150">
                <h3 className="font-bold mb-4 text-lg">Điểm danh trong ngày</h3>
                <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
                    <button onClick={() => onNavigate('manual')} className="flex-1 text-center p-3 font-semibold bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/30 transition-colors">Bắt đầu Điểm danh thủ công</button>
                    <button onClick={() => onNavigate('camera')} className="flex-1 text-center p-3 font-semibold bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/30 transition-colors">Xem kết quả từ Camera AI</button>
                    <button onClick={() => onNavigate('history')} className="flex-1 text-center p-3 font-semibold bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/30 transition-colors">Xem lịch sử</button>
                </div>
            </div>

            <div className="relative p-4 rounded-2xl shadow-lg bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-b-4 border-indigo-800/80 active:translate-y-0.5 active:border-b-2 transition-transform duration-150">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">Đơn xin phép</h3>
                    {pendingRequests.length > 0 && (
                        <span className="px-2.5 py-1 text-xs font-bold text-white bg-red-500 rounded-full shadow-md">{pendingRequests.length} chờ duyệt</span>
                    )}
                </div>
                <div className="space-y-2 pr-2">
                    {pendingRequests.length === 0 && <p className="text-sm text-indigo-200 text-center py-4">Không có đơn xin phép nào.</p>}
                    {pendingRequests.map(request => (
                         <div key={request.id} onClick={() => setSelectedRequest(request)} className="p-3 bg-yellow-100 border-l-4 border-yellow-400 rounded-r-lg cursor-pointer hover:bg-yellow-200 transition-colors">
                            <p className="font-bold text-sm text-yellow-900">{request.studentName} ({request.className})</p>
                            <p className="text-xs text-yellow-800 truncate">{request.reason}</p>
                        </div>
                    ))}
                </div>
                {initialLeaveRequests.filter(r => r.status === 'pending').length > 0 && (
                    <button className="text-sm font-semibold text-white mt-4 w-full text-center hover:underline">Xem tất cả đơn</button>
                )}
            </div>

            <div>
              <h4 className="mt-4 mb-2 text-sm font-bold text-slate-600 px-2 uppercase tracking-wider">ĐIỂM DANH THEO TIẾT DẠY (GVBM)</h4>
              <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200/80 space-y-2">
                  {subjectClasses.map(c => (
                      <div key={c.id} className="p-3 bg-indigo-50 rounded-lg flex justify-between items-center">
                          <div>
                              <p className="font-bold text-sm text-slate-800">{`Lớp ${c.name}`}</p>
                              <p className="text-xs text-slate-500">{c.period}</p>
                          </div>
                          <button onClick={() => onSubjectAttendClick(c.name)} className="px-4 py-1.5 text-xs font-semibold bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">Điểm danh</button>
                      </div>
                  ))}
              </div>
            </div>
        </div>
      </main>
      
      {selectedRequest && (
        <LeaveRequestModal 
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
    </div>
  );
};

export default AttendanceMainScreen;