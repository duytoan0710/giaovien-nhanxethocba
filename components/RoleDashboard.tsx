import React from 'react';
import { type Role } from '../types';
import { SchoolLogoIcon } from './Icons';

interface RoleDashboardProps {
  role: Role;
  onGoBack: () => void;
}

const RoleDashboard: React.FC<RoleDashboardProps> = ({ role, onGoBack }) => {
  const IconComponent = role.icon;
  return (
    <div className="w-full h-full text-slate-800">
      <div className="relative flex flex-col items-center justify-between min-h-full">
        <header className="sticky top-0 z-10 w-full p-4 flex justify-between items-center bg-white/70 backdrop-blur-lg border-b border-slate-200">
            <div className="flex items-center space-x-3">
                <div className="p-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
                    <SchoolLogoIcon className="h-6 w-6 text-indigo-600" />
                </div>
                <h1 className="text-xl font-bold text-slate-800">Cổng thông tin</h1>
            </div>
            <button
            onClick={onGoBack}
            className="px-4 py-2 text-sm font-semibold text-slate-600 bg-white/50 backdrop-blur-sm border border-slate-300 rounded-lg hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-50 transition-colors"
            >
            Quay lại
            </button>
        </header>

        <main className="text-center px-4 flex-grow flex flex-col items-center justify-center">
            <div className="flex items-center justify-center h-24 w-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mx-auto mb-6 shadow-lg shadow-indigo-500/30">
            <IconComponent className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Chào mừng bạn!</h2>
            <p className="mt-2 text-lg text-slate-500">
            Bạn đang đăng nhập với vai trò:
            </p>
             <span className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                {role.name}
            </span>
            <p className="mt-8 text-slate-500 max-w-sm mx-auto text-sm">
            Giao diện dành cho vai trò này sẽ được phát triển trong các phiên bản tiếp theo.
            </p>
        </main>

        <footer className="w-full text-center text-slate-500 text-xs p-4">
            <p>&copy; {new Date().getFullYear()} School Portal. All rights reserved.</p>
        </footer>
        </div>
    </div>
  );
};

export default RoleDashboard;