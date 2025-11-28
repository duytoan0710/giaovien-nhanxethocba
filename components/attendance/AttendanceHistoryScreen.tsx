
import React from 'react';
import { ArrowLeftIcon } from '../Icons';

interface AttendanceHistoryScreenProps {
  onBack: () => void;
}

const historyData = [
    { stt: 1, name: 'Huỳnh Phương Phương', avatar: 'https://i.pravatar.cc/150?u=student1', status: 'Có mặt' },
    { stt: 2, name: 'Đặng Thị Nga', avatar: 'https://i.pravatar.cc/150?u=student2', status: 'Có mặt' },
    { stt: 3, name: 'Bùi Thúy Bình', avatar: 'https://i.pravatar.cc/150?u=student3', status: 'Có mặt' },
    { stt: 4, name: 'Phạm Ngọc Dung', avatar: 'https://i.pravatar.cc/150?u=student4', status: 'Có mặt' },
    { stt: 5, name: 'Ngô Phương Thảo', avatar: 'https://i.pravatar.cc/150?u=student5', status: 'Vắng' },
    { stt: 6, name: 'Đỗ Đức An', avatar: 'https://i.pravatar.cc/150?u=student6', status: 'Có mặt' },
];

const getStatusChipColor = (status: string) => {
    return status === 'Có mặt' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
}

const AttendanceHistoryScreen: React.FC<AttendanceHistoryScreenProps> = ({ onBack }) => {
  return (
    <div className="w-full h-full flex flex-col bg-slate-100">
        <header className="sticky top-0 z-10 p-4 flex items-center space-x-4 bg-white/80 backdrop-blur-lg border-b border-slate-200">
            <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full">
                <ArrowLeftIcon className="h-5 w-5" />
                <span className="sr-only">Quay lại</span>
            </button>
            <h1 className="text-lg font-bold text-slate-800">Lịch sử điểm danh</h1>
        </header>

        <main className="flex-grow flex flex-col p-4 space-y-4">
            <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-center space-x-2">
                <label htmlFor="history-date" className="font-semibold text-slate-600 text-sm">Xem lịch sử ngày:</label>
                <input 
                    type="date" 
                    id="history-date" 
                    defaultValue="2025-11-25" 
                    className="border border-slate-300 rounded-md p-2 text-sm text-slate-800 bg-transparent outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
                />
            </div>

            <div className="grid grid-cols-5 gap-3 text-center">
                <div className="bg-slate-200 p-2 rounded-lg"><div className="text-xs font-semibold text-slate-600">Sĩ số</div><div className="text-xl font-bold">12</div></div>
                <div className="bg-green-100 p-2 rounded-lg"><div className="text-xs font-semibold text-green-700">Có mặt</div><div className="text-xl font-bold text-green-700">11</div></div>
                <div className="bg-red-100 p-2 rounded-lg"><div className="text-xs font-semibold text-red-700">Vắng</div><div className="text-xl font-bold text-red-700">1</div></div>
                <div className="bg-yellow-100 p-2 rounded-lg"><div className="text-xs font-semibold text-yellow-700">Trễ</div><div className="text-xl font-bold text-yellow-700">0</div></div>
                <div className="bg-blue-100 p-2 rounded-lg"><div className="text-xs font-semibold text-blue-700">Có phép</div><div className="text-xl font-bold text-blue-700">0</div></div>
            </div>

            <div className="flex-grow bg-white rounded-lg shadow-sm">
                <ul className="divide-y divide-slate-100">
                    {historyData.map((student, index) => (
                        <li key={student.stt} className="p-3 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <span className="text-sm font-semibold text-slate-400 w-5 text-center">{index + 1}</span>
                                <img src={student.avatar} alt={student.name} className="h-10 w-10 rounded-full" />
                                <span className="font-semibold text-slate-700">{student.name}</span>
                            </div>
                            <div>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusChipColor(student.status)}`}>{student.status}</span>
                            </div>
                        </li>
                    ))}
                     <li className="p-3 flex items-center justify-center text-sm text-slate-400">...</li>
                </ul>
            </div>
        </main>
    </div>
  );
};

export default AttendanceHistoryScreen;