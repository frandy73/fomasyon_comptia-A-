import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Topic } from '../types';
import { getLessonContent, getPracticalLab, askTutor } from '../services/geminiService';

interface Props {
  topic: Topic;
  onComplete: () => void;
  onStartQuiz: () => void;
  isCompleted: boolean;
}

type Tab = 'course' | 'lab' | 'tutor';

const LessonContent: React.FC<Props> = ({ topic, onComplete, onStartQuiz, isCompleted }) => {
  const [activeTab, setActiveTab] = useState<Tab>('course');
  
  // Content States
  const [courseContent, setCourseContent] = useState<string>('');
  const [labContent, setLabContent] = useState<string>('');
  
  // Loading States
  const [loadingCourse, setLoadingCourse] = useState<boolean>(true);
  const [loadingLab, setLoadingLab] = useState<boolean>(false); 
  
  // Tutor States
  const [tutorQuery, setTutorQuery] = useState('');
  const [tutorResponse, setTutorResponse] = useState('');
  const [askingTutor, setAskingTutor] = useState(false);

  // Load Course Content on mount
  useEffect(() => {
    let isMounted = true;
    const loadLesson = async () => {
      setLoadingCourse(true);
      const cached = localStorage.getItem(`lesson_${topic.id}`);
      if (cached) {
        if (isMounted) {
          setCourseContent(cached);
          setLoadingCourse(false);
        }
      } else {
        const text = await getLessonContent(topic.contentPrompt);
        if (isMounted) {
          setCourseContent(text);
          localStorage.setItem(`lesson_${topic.id}`, text);
          setLoadingCourse(false);
        }
      }
    };
    loadLesson();
    return () => { isMounted = false; };
  }, [topic]);

  // Load Lab Content when tab is clicked
  useEffect(() => {
    if (activeTab === 'lab' && !labContent && topic.labPrompt) {
      const loadLab = async () => {
        setLoadingLab(true);
        const cached = localStorage.getItem(`lab_${topic.id}`);
        if (cached) {
          setLabContent(cached);
          setLoadingLab(false);
        } else {
          const text = await getPracticalLab(topic.labPrompt || '');
          setLabContent(text);
          localStorage.setItem(`lab_${topic.id}`, text);
          setLoadingLab(false);
        }
      };
      loadLab();
    }
  }, [activeTab, topic, labContent]);

  const handleTutorAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorQuery.trim()) return;
    setAskingTutor(true);
    const answer = await askTutor(tutorQuery, topic.contentPrompt);
    setTutorResponse(answer);
    setAskingTutor(false);
    setTutorQuery('');
  };

  const TabButton = ({ id, label, icon }: { id: Tab, label: string, icon: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-3 text-sm font-bold flex items-center justify-center transition-colors border-b-2 ${
        activeTab === id 
          ? 'border-blue-600 text-blue-600 bg-blue-50' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
      }`}
    >
      <span className="mr-2 text-lg">{icon}</span>
      {label}
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto pb-24">
      {/* Header with Objectives */}
      <div className="bg-white p-6 shadow-sm border-b border-gray-100 mb-2">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{topic.title}</h2>
        <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
          <h4 className="text-xs uppercase font-bold text-yellow-800 mb-2 tracking-wide">Objektif jounen an :</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            {topic.objectives.map((obj, i) => (
              <li key={i} className="flex items-start">
                <span className="text-yellow-500 mr-2">✓</span> {obj}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white shadow-sm sticky top-[57px] z-10">
        <TabButton id="course" label="Kou" icon="📖" />
        <TabButton id="lab" label="TP / Lab" icon="🛠️" />
        <TabButton id="tutor" label="Tuteur" icon="🎓" />
      </div>

      <div className="p-4 md:p-6">
        {/* COURSE TAB */}
        {activeTab === 'course' && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 min-h-[300px]">
            {loadingCourse ? (
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <p className="text-center text-gray-400 mt-4 text-sm">N ap chaje kou a...</p>
              </div>
            ) : (
              <div className="prose prose-blue max-w-none prose-headings:text-blue-900 prose-a:text-blue-600 prose-code:text-pink-600 prose-code:bg-pink-50 prose-code:px-1 prose-code:rounded prose-pre:bg-gray-800 prose-pre:text-white">
                <ReactMarkdown>{courseContent}</ReactMarkdown>
              </div>
            )}
          </div>
        )}

        {/* LAB TAB */}
        {activeTab === 'lab' && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 min-h-[300px]">
            {loadingLab ? (
               <div className="flex flex-col items-center justify-center h-40">
                  <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-3"></div>
                  <p className="text-gray-500">N ap prepare TP pèsonalize w la...</p>
               </div>
            ) : !topic.labPrompt ? (
               <p className="text-gray-500 italic text-center">Pa gen TP espesifik pou leson sa a.</p>
            ) : (
              <div className="prose prose-green max-w-none prose-headings:text-green-900">
                <ReactMarkdown>{labContent}</ReactMarkdown>
                <div className="mt-8 bg-green-50 p-4 rounded text-center border border-green-200 not-prose">
                  <p className="text-green-800 font-medium">Lè w fin fè TP a (menm nan tèt ou), pase nan Kwiz la !</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TUTOR TAB */}
        {activeTab === 'tutor' && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 min-h-[300px] flex flex-col">
            <h3 className="font-bold text-gray-800 mb-4">Poze Tuteur IA a kesyon w yo</h3>
            
            <div className="flex-1 overflow-y-auto mb-4 bg-gray-50 rounded-lg p-4 border border-gray-200 h-64">
              {tutorResponse ? (
                 <div className="space-y-4">
                    <div className="flex justify-end">
                       <div className="bg-blue-100 text-blue-900 p-3 rounded-lg rounded-tr-none max-w-[80%]">
                         {tutorQuery || "Dènye kesyon"}
                       </div>
                    </div>
                    <div className="flex justify-start">
                       <div className="bg-white border border-gray-200 text-gray-800 p-3 rounded-lg rounded-tl-none max-w-[90%] shadow-sm">
                         <span className="font-bold block text-xs text-blue-600 mb-1">Tuteur</span>
                         {tutorResponse}
                       </div>
                    </div>
                 </div>
              ) : (
                <div className="text-center text-gray-400 mt-10">
                  <p>Mwen la pou m ede w !</p>
                  <p className="text-xs mt-2">Eseye: "Èske w ka esplike m konsèp X la ankò ?"</p>
                </div>
              )}
            </div>

            <form onSubmit={handleTutorAsk} className="flex gap-2">
              <input 
                type="text" 
                value={tutorQuery}
                onChange={(e) => setTutorQuery(e.target.value)}
                placeholder="Ekri kesyon w la la..."
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={askingTutor}
              />
              <button 
                type="submit" 
                disabled={askingTutor}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
              >
                Voye
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex justify-between items-center z-20 md:static md:bg-transparent md:border-0 md:p-6 md:pt-0">
        <button 
           onClick={onComplete}
           disabled={isCompleted}
           className={`flex-1 md:flex-none px-6 py-3 rounded-lg font-bold shadow-sm transition-colors mr-3 ${isCompleted ? 'bg-green-100 text-green-800 cursor-default' : 'bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50'}`}
        >
          {isCompleted ? '✓ Fini' : 'Make kòm fini'}
        </button>
        
        <button 
          onClick={onStartQuiz}
          className="flex-1 md:flex-none bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-blue-700 transition-colors"
        >
          {topic.type === 'exam' ? 'Kòmanse Egzamen' : 'Kwiz Rapid'}
        </button>
      </div>
    </div>
  );
};

export default LessonContent;