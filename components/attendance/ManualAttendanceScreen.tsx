
import React, { useState, useMemo } from 'react';
import { students_10A1 } from '../../data/attendanceData';
import { type Student } from '../../data/attendanceData';
import { ArrowLeftIcon } from '../Icons';

interface ManualAttendanceScreenProps {
  onBack: () => void;
}

type Status = 'present' | 'absent' | 'late' | 'permitted';

const ManualAttendanceScreen: React.FC<ManualAttendanceScreenProps> = ({ onBack }) => {
    const [students, setStudents] = useState<Student[]>(students_10A1);

    const handleStatusChange = (studentId: number, status: Status) => {
        setStudents(currentStudents => 
            currentStudents.map(s => s.id === studentId ? { ...s, status } : s)
        );
    };

    const counts = useMemo(() => {
        return students.reduce((acc, student) => {
            acc[student.status] = (acc[student.status] || 0) + 1;
            return acc;
        }, {} as Record<Status, number>);
    }, [students]);

    const totalStudents = students.length;

    return (
        <div className="w-full h-full flex flex-col bg-slate-50">
            <header className="sticky top-0 z-10 p-4 flex items-center space-x-4 bg-white/80 backdrop-blur-lg border-b border-slate-200">
                <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full flex items-center space-x-1">
                    <ArrowLeftIcon className="h-5 w-5" />
                    <span className="text-sm font-semibold">Quay lại</span>
                </button>
                <div className="text-center flex-grow">
                    <h1 className="text-lg font-bold text-slate-800">Điểm danh Lớp 10A1</h1>
                    <p className="text-xs text-slate-500">Thứ Tư, 26/11/2025</p>
                </div>
                <div className="w-12"></div> 
            </header>
            
            <main className="flex-grow flex flex-col p-4 space-y-4">
                <div className="grid grid-cols-5 gap-3 text-center">
                    <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-200/80"><div className="text-xs font-semibold text-slate-600">Sĩ số</div><div className="text-xl font-bold">{totalStudents}</div></div>
                    <div className="bg-green-100 p-2 rounded-lg shadow-sm"><div className="text-xs font-semibold text-green-700">Có mặt</div><div className="text-xl font-bold text-green-700">{counts.present || 0}</div></div>
                    <div className="bg-red-100 p-2 rounded-lg shadow-sm"><div className="text-xs font-semibold text-red-700">Vắng</div><div className="text-xl font-bold text-red-700">{counts.absent || 0}</div></div>
                    <div className="bg-yellow-100 p-2 rounded-lg shadow-sm"><div className="text-xs font-semibold text-yellow-700">Trễ</div><div className="text-xl font-bold text-yellow-700">{counts.late || 0}</div></div>
                    <div className="bg-blue-100 p-2 rounded-lg shadow-sm"><div className="text-xs font-semibold text-blue-700">Có phép</div><div className="text-xl font-bold text-blue-700">{counts.permitted || 0}</div></div>
                </div>

                <div className="flex-grow space-y-3 pr-1">
                    {students.map((student, index) => (
                        <div key={student.id} className="bg-white p-3 rounded-xl shadow-sm border border-slate-200/80">
                            <div className="flex items-center space-x-3">
                                <span className="text-sm font-semibold text-slate-400 w-5 text-center">{index + 1}</span>
                                <img src={student.avatarUrl} alt={student.name} className="h-10 w-10 rounded-full" />
                                <p className="font-semibold text-slate-700 flex-1">{student.name}</p> 
                            </div>
                            <div className="grid grid-cols-4 gap-2 mt-3">
                                <button onClick={() => handleStatusChange(student.id, 'present')} className={`w-full py-1.5 text-xs font-semibold rounded-md transition-all duration-150 ${student.status === 'present' ? 'bg-green-600 text-white shadow' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}>Có mặt</button>
                                <button onClick={() => handleStatusChange(student.id, 'absent')} className={`w-full py-1.5 text-xs font-semibold rounded-md transition-all duration-150 ${student.status === 'absent' ? 'bg-red-600 text-white shadow' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>Vắng</button>
                                <button onClick={() => handleStatusChange(student.id, 'late')} className={`w-full py-1.5 text-xs font-semibold rounded-md transition-all duration-150 ${student.status === 'late' ? 'bg-yellow-500 text-white shadow' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'}`}>Trễ</button>
                                <button onClick={() => handleStatusChange(student.id, 'permitted')} className={`w-full py-1.5 text-xs font-semibold rounded-md transition-all duration-150 ${student.status === 'permitted' ? 'bg-blue-600 text-white shadow' : 'bg-white text-blue-700 border border-blue-400 hover:bg-blue-50'}`}>Có phép</button>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-full p-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-lg shadow-indigo-500/30">Hoàn tất</button>
            </main>
        </div>
    );
};

export default ManualAttendanceScreen;