import React, { useState, useEffect } from 'react';
import { EXAMS } from './constants';
import { ViewState, UserProgress, Topic } from './types';
import ProgressBar from './components/ProgressBar';
import LessonContent from './components/LessonContent';
import QuizModule from './components/QuizModule';
import FlashcardModule from './components/FlashcardModule';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.DASHBOARD);
  const [activeCoreId, setActiveCoreId] = useState<string>('core1');
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  
  // Initialize state from localStorage or default
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem('userProgress');
      return saved ? JSON.parse(saved) : {
        completedTopics: [],
        quizScores: {},
        currentCoreId: 'core1'
      };
    } catch (e) {
      return { completedTopics: [], quizScores: {}, currentCoreId: 'core1' };
    }
  });

  // Persist progress changes
  useEffect(() => {
    localStorage.setItem('userProgress', JSON.stringify(progress));
  }, [progress]);

  const activeCore = EXAMS.find(e => e.id === activeCoreId) || EXAMS[0];

  // Calculations for dashboard
  const totalTopics = activeCore.domains.reduce((acc, d) => acc + d.topics.length, 0);
  const completedCount = activeCore.domains.reduce((acc, d) => {
    return acc + d.topics.filter(t => progress.completedTopics.includes(t.id)).length;
  }, 0);

  const handleStartLesson = (topic: Topic) => {
    setActiveTopic(topic);
    setViewState(ViewState.LESSON);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteLesson = () => {
    if (activeTopic && !progress.completedTopics.includes(activeTopic.id)) {
      setProgress(prev => ({
        ...prev,
        completedTopics: [...prev.completedTopics, activeTopic.id]
      }));
    }
  };

  const handleStartQuiz = () => {
    setViewState(ViewState.QUIZ);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizFinish = (score: number) => {
    if (activeTopic) {
      setProgress(prev => ({
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [activeTopic.id]: Math.max(prev.quizScores[activeTopic.id] || 0, score)
        }
      }));
    }
    setViewState(ViewState.DASHBOARD);
    setActiveTopic(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    if (confirm("Èske ou vle efase tout pwogrè ou nèt? Sa pa ka anile.")) {
      const resetState = {
        completedTopics: [],
        quizScores: {},
        currentCoreId: 'core1'
      };
      setProgress(resetState);
      localStorage.clear(); // Clear all cached lessons/labs too
      alert("Pwogrè efase ak siksè.");
      window.location.reload();
    }
  };

  const renderDashboard = () => (
    <div className="max-w-4xl mx-auto px-4 py-6 animate-fadeIn">
      <header className="mb-8">
        <div className="flex justify-between items-start mb-6">
           <div>
             <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-1 tracking-tight">Siksè A+</h1>
             <p className="text-slate-500 text-sm md:text-base font-medium">Sant fòmasyon entèlijan pou teknisyen CompTIA.</p>
           </div>
           
           <div className="flex gap-2">
             <button 
               onClick={() => setViewState(ViewState.FLASHCARDS)}
               className="bg-indigo-600 text-white p-2 md:px-4 md:py-2 rounded-xl shadow-lg shadow-indigo-200 font-bold text-sm flex items-center hover:bg-indigo-700 transition-all active:scale-95"
               title="Kat Memwa"
             >
               <span className="md:mr-2 text-xl">📇</span>
               <span className="hidden md:inline">Kat Memwa</span>
             </button>
           </div>
        </div>
        
        {/* Core Switcher */}
        <div className="flex bg-slate-200/50 backdrop-blur-sm rounded-2xl p-1.5 border border-slate-200 w-full overflow-x-auto no-scrollbar">
          {EXAMS.map(exam => (
            <button
              key={exam.id}
              onClick={() => setActiveCoreId(exam.id)}
              className={`flex-1 whitespace-nowrap px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeCoreId === exam.id ? 'bg-white text-blue-700 shadow-sm border border-slate-100' : 'text-slate-500 hover:text-slate-800'}`}
            >
              {exam.title}
            </button>
          ))}
        </div>
      </header>

      {/* Stats Card */}
      <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-6 rounded-3xl shadow-xl shadow-blue-100 mb-10 text-white relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="font-black text-2xl mb-1">{activeCore.code}</h3>
              <p className="text-blue-100 text-xs font-medium uppercase tracking-widest">Estati Sètifikasyon</p>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black">{Math.round((completedCount/totalTopics)*100)}%</span>
            </div>
          </div>
          <div className="w-full bg-blue-900/40 rounded-full h-3 mb-2 border border-white/10">
            <div 
              className="bg-white h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
              style={{ width: `${(completedCount/totalTopics)*100}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[10px] font-bold text-blue-100/80">
            <span>{completedCount} LESON FINI</span>
            <span>{totalTopics} LESON TOTAL</span>
          </div>
        </div>
      </div>

      {/* Domain List */}
      <div className="space-y-10">
        {activeCore.domains.map(domain => (
          <div key={domain.id} className="animate-slideUp">
            <h3 className="font-black text-slate-400 uppercase tracking-[0.2em] text-[10px] mb-4 ml-1 flex items-center">
              <span className="w-8 h-px bg-slate-200 mr-3"></span>
              {domain.title}
            </h3>
            <div className="grid gap-3">
              {domain.topics.map((topic, index) => {
                const isCompleted = progress.completedTopics.includes(topic.id);
                const score = progress.quizScores[topic.id];
                const isExam = topic.type === 'exam';
                
                return (
                  <button 
                    key={topic.id}
                    onClick={() => handleStartLesson(topic)}
                    className={`w-full text-left px-5 py-5 transition-all rounded-2xl flex items-center justify-between group border-2
                      ${isExam 
                        ? 'bg-amber-50 border-amber-100 hover:border-amber-300 shadow-sm' 
                        : isCompleted 
                          ? 'bg-white border-green-100 hover:border-green-200' 
                          : 'bg-white border-slate-100 hover:border-blue-200 hover:shadow-soft'}
                    `}
                  >
                    <div className="flex-1 pr-4">
                      <div className="flex items-center mb-1">
                        {isExam && (
                          <span className="bg-amber-200 text-amber-800 text-[9px] font-black px-2 py-0.5 rounded-md mr-2 uppercase tracking-tight">Egzamen Blanc</span>
                        )}
                        {!isExam && (
                          <span className={`text-[10px] font-bold mr-2 px-1.5 py-0.5 rounded ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                            {index + 1}
                          </span>
                        )}
                        <h4 className={`font-bold text-base ${isCompleted ? 'text-slate-900' : 'text-slate-700'} ${isExam ? 'text-amber-900' : ''}`}>
                          {topic.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-500 font-medium line-clamp-1 opacity-80">{topic.description}</p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      {score !== undefined && (
                        <div className={`text-[10px] font-black px-2 py-1 rounded-lg ${score >= 80 ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}>
                          {score}%
                        </div>
                      )}
                      
                      {isCompleted ? (
                         <div className="w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-100 border-2 border-green-400">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                         </div>
                      ) : (
                        <div className={`w-10 h-10 border-2 rounded-2xl flex items-center justify-center transition-colors ${isExam ? 'border-amber-300 text-amber-500 bg-amber-100/50' : 'border-slate-200 text-slate-300 group-hover:border-blue-300 group-hover:text-blue-400'}`}>
                           {isExam ? <span className="text-xl">🏆</span> : <span className="text-lg">→</span>}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info & Reset */}
      <footer className="mt-20 pt-10 border-t border-slate-200 flex flex-col items-center">
        <p className="text-slate-400 text-xs font-medium mb-6">Siksè A+ © 2025 - Edikasyon IT pou tout moun</p>
        <button 
          onClick={handleResetProgress}
          className="text-red-400 hover:text-red-600 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          Reset tout pwogrè yo
        </button>
      </footer>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Top Bar for Sub-pages */}
      {viewState !== ViewState.DASHBOARD && (
        <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 sticky top-0 z-40 flex items-center justify-between shadow-soft">
          <button 
            onClick={() => {
              setViewState(ViewState.DASHBOARD);
              setActiveTopic(null);
            }}
            className="text-slate-500 hover:text-blue-600 font-bold text-sm flex items-center transition-colors py-1 px-2 rounded-lg hover:bg-slate-50"
          >
            <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            <span className="hidden sm:inline">Dachboard</span>
          </button>
          
          <span className="font-black text-slate-800 truncate px-4 text-xs md:text-sm uppercase tracking-tighter max-w-[60%]">
            {viewState === ViewState.FLASHCARDS ? 'Kat Memwa / Memo' : activeTopic?.title}
          </span>
          
          <div className="w-10 flex justify-end">
             {/* Small indicator for active mode */}
             <div className={`w-2 h-2 rounded-full ${viewState === ViewState.QUIZ ? 'bg-amber-500 animate-pulse' : 'bg-blue-500'}`}></div>
          </div>
        </div>
      )}

      <main className="page-transition">
        {viewState === ViewState.DASHBOARD && renderDashboard()}
        
        {viewState === ViewState.LESSON && activeTopic && (
          <LessonContent 
            topic={activeTopic} 
            onComplete={handleCompleteLesson}
            onStartQuiz={handleStartQuiz}
            isCompleted={progress.completedTopics.includes(activeTopic.id)}
          />
        )}

        {viewState === ViewState.QUIZ && activeTopic && (
          <QuizModule 
            topic={activeTopic}
            onFinish={handleQuizFinish}
            onCancel={() => setViewState(ViewState.LESSON)}
          />
        )}

        {viewState === ViewState.FLASHCARDS && (
          <FlashcardModule onCancel={() => setViewState(ViewState.DASHBOARD)} />
        )}
      </main>
    </div>
  );
};

export default App;