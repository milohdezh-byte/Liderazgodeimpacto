import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useStorage } from './hooks/useStorage';
import { useProgress } from './hooks/useProgress';
import { useToast, ToastContainer } from './components/Toast';
import Navbar from './components/Navbar';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Assessment from './pages/Assessment';
import Modules from './pages/Modules';
import ModuleDetail from './pages/ModuleDetail';
import CoachingPlan from './pages/CoachingPlan';
import Achievements from './pages/Achievements';

export default function App() {
  const [user, setUser] = useStorage('liderazgo_user', null);
  const progressHook = useProgress();
  const { progress, getCurrentLevel, getLevelProgress, updateLoginStreak } = progressHook;
  const { toasts, addToast, removeToast } = useToast();

  const currentLevel = getCurrentLevel();
  const levelProgress = getLevelProgress();

  useEffect(() => {
    if (user) updateLoginStreak(addToast);
  }, [user]);

  if (!user) {
    return (
      <>
        <Onboarding onComplete={(data) => setUser(data)} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F8FAFD]">
        <Navbar
          user={user}
          progress={progress}
          currentLevel={currentLevel}
          levelProgress={levelProgress}
        />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={
              <Dashboard
                user={user}
                progress={progress}
                progressHook={progressHook}
              />
            } />
            <Route path="/diagnostico" element={
              <Assessment
                progressHook={progressHook}
                addToast={addToast}
              />
            } />
            <Route path="/modulos" element={
              <Modules progress={progress} />
            } />
            <Route path="/modulos/:slug" element={
              <ModuleDetail
                progressHook={progressHook}
                addToast={addToast}
              />
            } />
            <Route path="/mi-plan" element={
              <CoachingPlan
                user={user}
                progress={progress}
              />
            } />
            <Route path="/logros" element={
              <Achievements
                progress={progress}
                user={user}
              />
            } />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </BrowserRouter>
  );
}
