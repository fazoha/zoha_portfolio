
import React from 'react';
import { MapAreaContent, AreaID } from '../types';

interface DetailPanelProps {
  content: MapAreaContent;
  onClose: () => void;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({ content, onClose }) => {
  const renderDetails = () => {
    switch (content.id) {
      case AreaID.University:
        return (
          <div className="space-y-8">
            <div className="bg-red-50 p-6 rounded-3xl border border-red-100 shadow-sm">
              <div className="text-[10px] font-black text-red-700 uppercase tracking-widest mb-1">Academic Result</div>
              <div className="text-4xl font-black text-slate-900 leading-none mb-1">{content.details.gpa}</div>
              <div className="text-sm text-slate-500 font-medium">{content.details.degree}</div>
            </div>

            <div>
              <h4 className="font-black text-slate-900 mb-4 text-xl tracking-tight">Relevant Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {content.details.coursework.map((course: string, i: number) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-slate-50 text-slate-700 rounded-xl text-xs font-bold border border-slate-100 shadow-sm hover:border-red-200 hover:bg-red-50 transition-all cursor-default"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-black text-slate-900 mb-4 text-xl tracking-tight">Achievements</h4>
              {content.details.awards.map((award: any, i: number) => (
                <div key={i} className="mb-6 last:mb-0 pl-5 border-l-4 border-red-200">
                  <div className="flex justify-between items-start mb-1 gap-4">
                    <span className="font-bold text-slate-800 leading-tight">{award.title}</span>
                    <span className="text-[10px] bg-red-100 text-red-800 px-3 py-1 rounded-full font-black whitespace-nowrap">{award.date}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{award.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case AreaID.Internship:
        return (
          <div className="space-y-12">
            {content.details.jobs.map((job: any, index: number) => (
              <div key={index} className="space-y-6">
                <div className="p-8 rounded-[2.5rem] shadow-xl bg-slate-900 text-white transition-all hover:scale-[1.02] duration-300">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div className="text-2xl font-black leading-tight text-white">{job.role}</div>
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap bg-blue-900/50 text-blue-200">
                      {job.date}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-blue-400">@{job.company}</div>
                </div>
                <div>
                  <h4 className="font-black text-slate-900 mb-5 text-xl">Key Responsibilities & Impact</h4>
                  <ul className="space-y-4">
                    {job.highlights.map((h: string, i: number) => (
                      <li key={i} className="flex gap-4 items-start bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group">
                        <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          ✓
                        </div>
                        <span className="text-sm text-slate-600 leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {index < content.details.jobs.length - 1 && <div className="h-px bg-slate-100 w-full" />}
              </div>
            ))}
          </div>
        );
      case AreaID.Projects:
        return (
          <div className="space-y-5">
            {content.details.projects.map((p: any, i: number) => (
              <div key={i} className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 transition-all hover:bg-blue-100/50 group">
                <div className="flex justify-between items-start mb-2">
                   <a 
                     href={p.link} 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="font-black text-slate-900 text-xl leading-none hover:text-blue-600 transition-colors flex items-center gap-2 group/title"
                   >
                     {p.name}
                     <svg className="w-4 h-4 opacity-0 group-hover/title:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                     </svg>
                   </a>
                </div>
                <div className="text-[10px] font-bold text-blue-600 mb-3 uppercase tracking-widest">{p.tech}</div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{p.desc}</p>
                {p.link && (
                  <a 
                    href={p.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    View Source 
                    <span className="text-xs">💻</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        );
      case AreaID.Skills:
        return (
          <div className="space-y-10">
            <div>
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-5 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-orange-100"></span> Programming Languages
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {content.details.languages.map((l: string) => (
                  <span key={l} className="px-5 py-3 bg-orange-50 text-orange-900 rounded-2xl text-xs font-black border border-orange-100 shadow-sm hover:bg-orange-100 transition-colors">{l}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-5 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-slate-200"></span> Technical Tools
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {content.details.tools.map((t: string) => (
                  <span key={t} className="px-5 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-colors">{t}</span>
                ))}
              </div>
            </div>
          </div>
        );
      case AreaID.Future:
        return (
          <div className="space-y-4">
            {content.details.goals.map((g: string, i: number) => (
              <div key={i} className="flex items-center gap-5 bg-slate-50 p-5 rounded-3xl border border-slate-200 transition-all hover:translate-x-2">
                <div className="h-4 w-4 bg-slate-900 rounded-full shrink-0"></div>
                <span className="text-slate-800 font-bold text-lg leading-tight">{g}</span>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white shadow-2xl z-50 transform transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) border-l border-slate-200 flex flex-col font-sans">
      <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-white">
        <div className="flex items-center gap-6">
          <span className="text-6xl drop-shadow-sm">{content.icon}</span>
          <div>
            <h2 className="text-4xl font-serif font-black text-slate-900 leading-none mb-1">{content.title}</h2>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{content.subtitle}</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-4 hover:bg-slate-50 rounded-full transition-all text-slate-400 hover:text-slate-900 active:scale-90 border border-transparent"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-12 bg-white">
        <div className="relative mb-12">
          <p className="text-2xl text-slate-700 font-serif italic leading-relaxed relative z-10">
            {content.description}
          </p>
          <div className="absolute -bottom-4 left-0 w-16 h-1 bg-blue-100 rounded-full"></div>
        </div>
        
        {renderDetails()}
      </div>

      <div className="p-10 bg-white border-t border-slate-100">
         <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-blue-600 transition-all active:scale-95 shadow-2xl shadow-slate-300"
          >
            Continue Journey
         </button>
      </div>
    </div>
  );
};
