'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Briefcase, Compass, GraduationCap, Search } from 'lucide-react';
import { AppView } from '@/context/AppContext';
import { COURSES, TRACKS } from '@/data/coursesData';
import { JOB_OPPORTUNITIES } from '@/data/jobsData';

export interface HeaderCommandPaletteProps {
  onClose: () => void;
  onSelectCourse: (courseId: string) => void;
  onNavigate: (route: string, view: AppView) => void;
}

export default function HeaderCommandPalette({
  onClose,
  onSelectCourse,
  onNavigate,
}: HeaderCommandPaletteProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const modalInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => modalInputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, []);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const deduplicateCourses = (courseList: typeof COURSES) => {
      const seen = new Set<string>();
      const result: typeof COURSES = [];
      for (const course of courseList) {
        const titleKey = course.title.trim().toLowerCase();
        if (!seen.has(titleKey) && !seen.has(course.id)) {
          seen.add(titleKey);
          seen.add(course.id);
          result.push(course);
        }
      }
      return result;
    };

    const deduplicateTracks = (trackList: typeof TRACKS) => {
      const seen = new Set<string>();
      const result: typeof TRACKS = [];
      for (const track of trackList) {
        const nameKey = track.name.trim().toLowerCase();
        if (!seen.has(nameKey) && !seen.has(track.id)) {
          seen.add(nameKey);
          seen.add(track.id);
          result.push(track);
        }
      }
      return result;
    };

    const deduplicateJobs = (jobList: typeof JOB_OPPORTUNITIES) => {
      const seen = new Set<string>();
      const result: typeof JOB_OPPORTUNITIES = [];
      for (const job of jobList) {
        const jobKey = `${job.title.trim().toLowerCase()}__${job.company.trim().toLowerCase()}`;
        const idKey = String(job.id);
        if (!seen.has(jobKey) && !seen.has(idKey)) {
          seen.add(jobKey);
          seen.add(idKey);
          result.push(job);
        }
      }
      return result;
    };

    if (!query) {
      return {
        courses: deduplicateCourses(COURSES).slice(0, 3),
        tracks: deduplicateTracks(TRACKS).slice(0, 2),
        jobs: deduplicateJobs(JOB_OPPORTUNITIES).slice(0, 3),
      };
    }

    const matchedCourses = deduplicateCourses(
      COURSES.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.subtitle?.toLowerCase().includes(query) ||
          c.category?.toLowerCase().includes(query)
      )
    ).slice(0, 3);

    const matchedTracks = deduplicateTracks(
      TRACKS.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query) ||
          t.category?.toLowerCase().includes(query)
      )
    ).slice(0, 2);

    const matchedJobs = deduplicateJobs(
      JOB_OPPORTUNITIES.filter(
        (j) =>
          j.title.toLowerCase().includes(query) ||
          j.company.toLowerCase().includes(query) ||
          j.neighborhood?.toLowerCase().includes(query) ||
          j.modality?.toLowerCase().includes(query)
      )
    ).slice(0, 3);

    return {
      courses: matchedCourses,
      tracks: matchedTracks,
      jobs: matchedJobs,
    };
  }, [searchQuery]);

  const hasAnyResults =
    searchResults.courses.length > 0 ||
    searchResults.tracks.length > 0 ||
    searchResults.jobs.length > 0;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-white/10">
          <Search className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
          <input
            ref={modalInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar cursos, vagas em Curitiba, trilhas..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-white transition cursor-pointer"
          >
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded">
              ESC
            </kbd>
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2 space-y-3 custom-scrollbar">
          {!hasAnyResults ? (
            <div className="py-8 text-center text-xs text-slate-400">
              Nenhum resultado para &quot;{searchQuery}&quot;
            </div>
          ) : (
            <>
              {searchResults.courses.length > 0 && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    <GraduationCap className="w-3 h-3" />
                    <span>Cursos</span>
                  </div>
                  {searchResults.courses.map((course) => (
                    <div
                      key={course.id}
                      onClick={() => {
                        onClose();
                        onSelectCourse(course.id);
                      }}
                      className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer group"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300">
                          {course.title}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-zinc-400">
                          {course.category} • {course.hours}h
                        </p>
                      </div>
                      <span className="text-[10px] text-purple-600 dark:text-purple-400 font-medium opacity-0 group-hover:opacity-100 transition">
                        Acessar ➔
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {searchResults.jobs.length > 0 && (
                <div className="space-y-1 pt-1 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <Briefcase className="w-3 h-3" />
                    <span>Vagas em Curitiba &amp; RMC</span>
                  </div>
                  {searchResults.jobs.map((job) => (
                    <div
                      key={job.id}
                      onClick={() => {
                        onClose();
                        onNavigate('/vagas', 'MAPA_PROXIMIDADE');
                      }}
                      className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer group"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300">
                          {job.title}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-zinc-400">
                          {job.company} • {job.neighborhood} • {job.salary}
                        </p>
                      </div>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium opacity-0 group-hover:opacity-100 transition">
                        Ver vaga ➔
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {searchResults.tracks.length > 0 && (
                <div className="space-y-1 pt-1 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    <Compass className="w-3 h-3" />
                    <span>Trilhas</span>
                  </div>
                  {searchResults.tracks.map((track) => (
                    <div
                      key={track.id}
                      onClick={() => {
                        onClose();
                        onNavigate('/trilhas', 'TRILHAS_DISPONIVEIS');
                      }}
                      className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition flex items-center justify-between cursor-pointer group"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300">
                          {track.name}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-zinc-400">
                          {track.hoursTotal}h totais
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-400" />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] text-slate-400 bg-slate-50/50 dark:bg-white/[0.02]">
          <span>Navegue com facilidade pelo SkillHub</span>
          <span>
            Pressione <kbd className="font-mono">ESC</kbd> para sair
          </span>
        </div>
      </div>
    </div>
  );
}
