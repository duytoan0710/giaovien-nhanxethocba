
import React, { useState } from 'react';
import { ArrowLeftIcon, ChevronDownIcon } from '../Icons';

interface CameraAiResultScreenProps {
  onBack: () => void;
}

const initialResults = [
    { stt: 1, name: 'Huỳnh Phương Phương', avatar: 'https://i.pravatar.cc/150?u=student1', timeIn: '07:25', timeOut: '16:30', result: 'Có mặt', permitted: false },
    { stt: 2, name: 'Đặng Thị Nga', avatar: 'https://i.pravatar.cc/150?u=student2', timeIn: '07:30', timeOut: '16:32', result: 'Có mặt', permitted: false },
    { stt: 3, name: 'Bùi Thúy Bình', avatar: 'https://i.pravatar.cc/150?u=student3', timeIn: '07:40', timeOut: '16:28', result: 'Trễ giờ', permitted: false },
    { stt: 4, name: 'Phạm Ngọc Dung', avatar: 'https://i.pravatar.cc/150?u=student4', timeIn: '07:28', timeOut: '16:31', result: 'Có mặt', permitted: false },
    { stt: 5, name: 'Ngô Phương Thảo', avatar: 'https://i.pravatar.cc/150?u=student5', timeIn: '--', timeOut: '--', result: 'Vắng', permitted: false },
    { stt: 6, name: 'Đỗ Đức An', avatar: 'https://i.pravatar.cc/150?u=student6', timeIn: '07:22', timeOut: '16:35', result: 'Có mặt', permitted: false },
];

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Có mặt': return 'bg-green-100 text-green-700 border-green-200';
        case 'Trễ giờ': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        case 'Vắng': return 'bg-red-100 text-red-700 border-red-200';
        default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
};

const CameraAiResultScreen: React.FC<CameraAiResultScreenProps> = ({ onBack }) => {
  const [results, setResults] = useState(initialResults);

  const handleStatusChange = (stt: number, newStatus: string) => {
      setResults(prevResults => prevResults.map(r => r.stt === stt ? {...r, result: newStatus} : r));
  };
  
  const handlePermittedChange = (stt: number) => {
      setResults(prevResults => prevResults.map(r => r.stt === stt ? {...r, permitted: !r.permitted} : r));
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-100">
        <header className="sticky top-0 z-10 p-4 flex items-center space-x-4 bg-white/80 backdrop-blur-lg border-b border-slate-200">
            <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full flex items-center space-x-1">
                 <ArrowLeftIcon className="h-5 w-5" />
                 <span className="text-sm font-semibold">Quay lại</span>
            </button>
            <div className="text-center flex-grow">
                <h1 className="text-lg font-bold text-slate-800">Kết quả từ Camera AI</h1>
            </div>
             <div className="w-20"></div> {/* Spacer to center title */}
        </header>

        <main className="flex-grow p-4">
            <div className="space-y-3">
                {results.map(r => (
                    <div key={r.stt} className="bg-white p-3 rounded-xl shadow-sm border border-slate-200/80">
                        {/* Top row: Student Info */}
                        <div className="flex items-center space-x-3 mb-3">
                            <span className="text-sm font-semibold text-slate-400 w-5 text-center">{r.stt}</span>
                            <img src={r.avatar} alt={r.name} className="h-10 w-10 rounded-full" />
                            <p className="font-semibold text-slate-700 flex-1">{r.name}</p> 
                        </div>

                        {/* Middle row: Timestamps */}
                        <div className="grid grid-cols-2 gap-2 text-sm mb-3 text-slate-500 pl-8">
                            <div><span className="font-semibold text-slate-600">Giờ vào:</span> {r.timeIn}</div>
                            <div><span className="font-semibold text-slate-600">Giờ ra:</span> {r.timeOut}</div>
                        </div>

                        {/* Bottom row: Actions */}
                        <div className="flex items-center justify-between space-x-2 pl-8">
                            <div className="relative flex-1">
                                <select 
                                    value={r.result} 
                                    onChange={(e) => handleStatusChange(r.stt, e.target.value)}
                                    className={`w-full appearance-none pl-3 pr-8 py-1.5 rounded-md text-xs font-semibold cursor-pointer border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${getStatusColor(r.result)}`}
                                >
                                    <option>Có mặt</option>
                                    <option>Trễ giờ</option>
                                    <option>Vắng</option>
                                </select>
                                <ChevronDownIcon className="h-4 w-4 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500" />
                            </div>

                            {r.result === 'Vắng' && (
                                <label className="flex items-center space-x-2 text-sm text-slate-600 pl-2">
                                    <input 
                                        type="checkbox" 
                                        checked={r.permitted}
                                        onChange={() => handlePermittedChange(r.stt)}
                                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                                    <span>Có phép</span>
                                </label>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </main>
        
        <footer className="sticky bottom-0 z-10 p-4 bg-white/80 backdrop-blur-lg border-t border-slate-200">
            <button className="w-full p-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">Xác nhận và Lưu</button>
        </footer>
    </div>
  );
};

export default CameraAiResultScreen;