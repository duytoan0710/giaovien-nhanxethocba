import React, { useState } from 'react';
import RoleSelectionScreen from './components/RoleSelectionScreen';
import RoleDashboard from './components/RoleDashboard';
import { type Role } from './types';
import PhoneFrame from './components/PhoneFrame';
import TeacherDashboard from './components/TeacherDashboard';

const App: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const handleSelectRole = (role: Role) => {
    setSelectedRole(role);
  };

  const handleGoBack = () => {
    setSelectedRole(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans antialiased">
      <PhoneFrame>
        {selectedRole ? (
          selectedRole.id === 'teacher' ? (
            <TeacherDashboard onGoBack={handleGoBack} />
          ) : (
            <RoleDashboard role={selectedRole} onGoBack={handleGoBack} />
          )
        ) : (
          <RoleSelectionScreen onSelectRole={handleSelectRole} />
        )}
      </PhoneFrame>
    </div>
  );
};

export default App;