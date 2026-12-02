'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import LandingPage from '@/components/LandingPage';
import LoginPage from '@/components/LoginPage';
import StudentDashboard from '@/components/StudentDashboard';
import CoursesView from '@/components/CoursesView';
import TracksView from '@/components/TracksView';
import MyCoursesView from '@/components/MyCoursesView';
import MyEvaluationsView from '@/components/MyEvaluationsView';
import CourseViewer from '@/components/CourseViewer';
import HoleriteSimulator from '@/components/HoleriteSimulator';
import BadgeWallet from '@/components/BadgeWallet';
import RecruiterDashboard from '@/components/RecruiterDashboard';
import DemoFeatureGuide from '@/components/DemoFeatureGuide';
import { useApp } from '@/context/AppContext';

// Importação dinâmica com SSR desativado para prevenir erros de hidratação/window no servidor
const CuritibaProximityMap = dynamic(() => import('@/components/CuritibaProximityMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-6xl mx-auto py-24 flex flex-col items-center justify-center space-y-4">
      <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
      <p className="text-xs text-zinc-400">Carregando painel de vagas...</p>
    </div>
  )
});

export default function HomePage() {
  const { currentView, role, isAuthenticated, setCurrentView } = useApp();

  // Keep view in sync when user changes role
  useEffect(() => {
    if (isAuthenticated) {
      if (role === 'RECRUTADOR' && currentView !== 'RECRUTADOR_RH') {
        setCurrentView('RECRUTADOR_RH');
      } else if (role === 'ALUNO' && currentView === 'RECRUTADOR_RH') {
        setCurrentView('DASHBOARD');
      }
    }
  }, [role, isAuthenticated]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] transition-colors duration-300">
      {/* Top Header (oculto na tela inicial de login) */}
      {isAuthenticated && <Header />}

      {/* Drawer Sidebar Modal (Só acessível após autenticação) */}
      {isAuthenticated && <Sidebar />}

      {/* Dynamic Main Content Area - Totalmente Centralizada */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto flex flex-col items-center justify-start">
        {!isAuthenticated ? (
          <LoginPage />
        ) : (
          <>
            <DemoFeatureGuide />
            {role === 'RECRUTADOR' ? (
              <RecruiterDashboard />
            ) : (
              <>
                {currentView === 'INICIO' && <StudentDashboard />}
                {currentView === 'LOGIN' && <StudentDashboard />}
                {currentView === 'DASHBOARD' && <StudentDashboard />}
                {currentView === 'CURSOS_DISPONIVEIS' && <CoursesView />}
                {currentView === 'MEUS_CURSOS' && <MyCoursesView />}
                {currentView === 'TRILHAS_DISPONIVEIS' && <TracksView />}
                {currentView === 'MINHAS_TRILHAS' && <TracksView />}
                {currentView === 'MINHAS_AVALIACOES' && <MyEvaluationsView />}
                {currentView === 'CURSOS' && <CoursesView />}
                {currentView === 'TRILHAS' && <TracksView />}
                {currentView === 'CURSO_DETALHE' && <CourseViewer />}
                {currentView === 'MAPA_PROXIMIDADE' && <CuritibaProximityMap />}
                {currentView === 'HOLERITE' && <HoleriteSimulator />}
                {currentView === 'BADGES_PERFIL' && <BadgeWallet />}
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}
