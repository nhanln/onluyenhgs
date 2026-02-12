
import React, { useState, useEffect } from 'react';
import { TeacherDashboard } from './views/TeacherDashboard';
import { StudentDashboard } from './views/StudentDashboard';
import { LoginView } from './views/LoginView';
import { UserRole, Student } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<{ role: UserRole; data: any } | null>(null);

  // Persistence check
  useEffect(() => {
    const savedUser = localStorage.getItem('edu_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (role: UserRole, data: any) => {
    const userData = { role, data };
    setUser(userData);
    localStorage.setItem('edu_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('edu_user');
  };

  if (!user) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">E</div>
            <h1 className="text-xl font-bold text-gray-900">EduMatrix</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user.data.fullName || user.data.username}</p>
              <p className="text-xs text-gray-500">{user.role === 'TEACHER' ? 'Giáo viên' : `Học sinh - Lớp ${user.data.class}`}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="text-sm font-medium text-red-600 hover:text-red-700 bg-red-50 px-3 py-2 rounded-lg transition-colors"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {user.role === 'TEACHER' ? (
          <TeacherDashboard />
        ) : (
          <StudentDashboard student={user.data} />
        )}
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; 2024 EduMatrix Management System. Power by Gemini AI.
        </div>
      </footer>
    </div>
  );
};

export default App;
