
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginView from './views/Login';
import ScheduleView from './views/Schedule';
import ClassDetailView from './views/ClassDetail';
import ConfirmationView from './views/Confirmation';
import SuccessView from './views/Success';
import ProfileView from './views/Profile';

const App: React.FC = () => {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      <HashRouter>
        <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark shadow-2xl relative">
          <Routes>
            <Route path="/" element={<LoginView />} />
            <Route path="/schedule" element={<ScheduleView />} />
            <Route path="/class/:classId" element={<ClassDetailView />} />
            <Route path="/confirm/:classId" element={<ConfirmationView />} />
            <Route path="/success" element={<SuccessView />} />
            <Route path="/profile" element={<ProfileView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </HashRouter>
    </div>
  );
};

export default App;
