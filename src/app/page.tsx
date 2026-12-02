'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import LoginPage from '@/components/LoginPage';
import { useApp } from '@/context/AppContext';

const ViewLoadingFallback = () => (
  <div className="w-full max-w-6xl mx-auto py-24 flex flex-col items-center justify-center space-y-4">
    <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
    <p className="text-xs text-zinc-400">Carregando módulo...</p>
  </div>
);

const Header = dynamic(() => import('@/components/Header'), { ssr: false });
const Sidebar = dynamic(() => import('@/components/Sidebar'), { ssr: false });
const DemoFeatureGuide = dynamic(() => import('@/components/DemoFeatureGuide'), { ssr: false });
const StudentDashboard = dynamic(() => import('@/components/StudentDashboard'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const CoursesView = dynamic(() => import('@/components/CoursesView'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const TracksView = dynamic(() => import('@/components/TracksView'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const MyCoursesView = dynamic(() => import('@/components/MyCoursesView'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const MyEvaluationsView = dynamic(() => import('@/components/MyEvaluationsView'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const CourseViewer = dynamic(() => import('@/components/CourseViewer'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const HoleriteSimulator = dynamic(() => import('@/components/HoleriteSimulator'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const BadgeWallet = dynamic(() => import('@/components/BadgeWallet'), {
  ssr: false,
  loading: ViewLoadingFallback,
});
const RecruiterDashboard = dynamic(() => import('@/components/RecruiterDashboard'), {
  ssr: false,
  loading: ViewLoadingFallback,
});

const CuritibaProximityMap = dynamic(() => import('@/components/CuritibaProximityMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-6xl mx-auto py-24 flex flex-col items-center justify-center space-y-4">
      <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
      <p className="text-xs text-zinc-400">Carregando painel de vagas...</p>
    </div>
  ),
});

export default function HomePage() {
  const { currentView, role, isAuthenticated, setCurrentView } = useApp();

  useEffect(() => {
    if (isAuthenticated) {
      if (role === 'RECRUTADOR' && currentView !== 'RECRUTADOR_RH') {
        setCurrentView('RECRUTADOR_RH');
      } else if (role === 'ALUNO' && currentView === 'RECRUTADOR_RH') {
        setCurrentView('DASHBOARD');
      }
    }
  }, [role, isAuthenticated, currentView, setCurrentView]);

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
                {(currentView === 'INICIO' ||
                  currentView === 'LOGIN' ||
                  currentView === 'DASHBOARD') && <StudentDashboard />}
                {(currentView === 'CURSOS_DISPONIVEIS' || currentView === 'CURSOS') && (
                  <CoursesView />
                )}
                {currentView === 'MEUS_CURSOS' && <MyCoursesView />}
                {(currentView === 'TRILHAS_DISPONIVEIS' ||
                  currentView === 'MINHAS_TRILHAS' ||
                  currentView === 'TRILHAS') && <TracksView />}
                {currentView === 'MINHAS_AVALIACOES' && <MyEvaluationsView />}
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
