import React from 'react';
import { ROLES } from '../constants';
import { type Role } from '../types';
import { SchoolLogoIcon } from './Icons';

interface RoleSelectionScreenProps {
  onSelectRole: (role: Role) => void;
}

const RoleCard: React.FC<{ role: Role; onSelect: () => void; index: number }> = ({ role, onSelect, index }) => {
  const IconComponent = role.icon;
  return (
    <button
      onClick={onSelect}
      className="group animate-fadeInUp flex flex-col items-center justify-start p-3 space-y-3 bg-white rounded-2xl border border-slate-200/80 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-50"
      aria-label={role.name}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
    >
      <div className="flex-shrink-0 flex items-center justify-center h-16 w-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full shadow-md">
        <IconComponent className="h-8 w-8 text-white" />
      </div>
      {/* Fixed height container for text to ensure alignment */}
      <div className="flex items-center justify-center h-12 w-full">
        <p className="font-semibold text-center text-slate-700 text-sm leading-snug px-1 group-hover:text-indigo-600 transition-colors">{role.name}</p>
      </div>
    </button>
  );
};

const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ onSelectRole }) => {
  return (
    <div className="w-full h-full flex flex-col">
      <header className="sticky top-0 z-10 px-6 pt-8 pb-4 bg-white/70 backdrop-blur-lg border-b border-slate-200">
        <div className="flex items-center space-x-4">
          <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-200">
            <SchoolLogoIcon className="h-8 w-8 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Cổng thông tin</h1>
            <p className="text-sm text-slate-500">Vui lòng chọn vai trò của bạn</p>
          </div>
        </div>
      </header>
      <main className="flex-grow w-full px-6 pb-6 pt-4">
        <div className="grid grid-cols-3 gap-4">
          {ROLES.map((role, index) => (
            <RoleCard key={role.id} role={role} onSelect={() => onSelectRole(role)} index={index} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default RoleSelectionScreen;