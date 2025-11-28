
import React from 'react';
import { type LeaveRequest } from '../../data/attendanceData';
import { XMarkIcon } from '../Icons';

interface LeaveRequestModalProps {
  request: LeaveRequest;
  onClose: () => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
}

const InfoRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <>
        <dt className="font-semibold text-slate-800">{label}</dt>
        <dd className="text-slate-600">{value}</dd>
    </>
);


const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ request, onClose, onApprove, onReject }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-auto animate-fadeInUp" style={{animationDuration: '0.3s'}} onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Đơn xin nghỉ học</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-full">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6 text-sm">
            <dl className="grid grid-cols-[auto,1fr] gap-x-4 gap-y-2">
                <InfoRow label="Kính gửi:" value={`Giáo viên chủ nhiệm Lớp ${request.className}`} />
                <InfoRow label="Tôi tên là:" value={request.details.guardianName} />
                <InfoRow label="Là phụ huynh của em:" value={`${request.studentName} (Lớp ${request.className})`} />
                <InfoRow label="Số điện thoại liên hệ:" value={request.details.guardianPhone} />
                <InfoRow label="Xin nghỉ ngày:" value={request.details.date} />
            </dl>
            
            <div className="mt-4">
                <p className="font-semibold text-slate-800">Lý do:</p>
                <div className="mt-1 p-3 bg-slate-100 rounded-lg text-slate-700 text-sm italic">
                    {request.details.fullReason}
                </div>
            </div>
            
            <div className="mt-6 text-center text-slate-600">
                <p>Gia đình xin chân thành cảm ơn.</p>
                <p className="mt-4 font-semibold text-slate-800">{request.details.guardianName}</p>
            </div>
        </div>
        <div className="p-4 bg-slate-50 rounded-b-2xl flex justify-end space-x-3">
          <button 
            onClick={() => onReject(request.id)}
            className="px-6 py-2.5 font-semibold text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300/80 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2">
            Từ chối
          </button>
          <button 
            onClick={() => onApprove(request.id)}
            className="px-6 py-2.5 font-semibold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
            Duyệt đơn
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaveRequestModal;
