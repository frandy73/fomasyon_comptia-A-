import React, { useState, useEffect } from 'react';
import { Topic, QuizQuestion } from '../types';
import { generateQuizQuestion } from '../services/geminiService';

interface Props {
  topic: Topic;
  onFinish: (score: number) => void;
  onCancel: () => void;
}

const QuizModule: React.FC<Props> = ({ topic, onFinish, onCancel }) => {
  // Configuration based on topic type
  const isExam = topic.type === 'exam';
  const totalQuestions = isExam ? 15 : 5; 

  // State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [sessionFinished, setSessionFinished] = useState(false);

  // Determine difficulty based on progression
  const getDifficulty = (index: number, total: number): 'Easy' | 'Medium' | 'Hard' => {
    if (isExam) return 'Hard'; // Exams are always hard/scenario based
    const progress = index / total;
    if (progress < 0.4) return 'Easy';
    if (progress < 0.7) return 'Medium';
    return 'Hard';
  };

  useEffect(() => {
    let isMounted = true;
    const fetchQuestion = async () => {
      setLoading(true);
      setShowResult(false);
      setSelectedOption(null);
      
      const difficulty = getDifficulty(currentQuestionIndex, totalQuestions);
      const q = await generateQuizQuestion(topic.title, difficulty, isExam);
      
      if (isMounted) {
        if (q) {
          setCurrentQuestion(q);
        } else {
          // Fallback or error handling implies retry automatically once
          if (retryCount < 3) {
             setRetryCount(prev => prev + 1);
             return; // Effect will re-run
          }
        }
        setLoading(false);
      }
    };
    fetchQuestion();
    return () => { isMounted = false; };
  }, [currentQuestionIndex, topic, retryCount]);

  const handleOptionClick = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setShowResult(true);
    if (currentQuestion && selectedOption === currentQuestion.correctAnswerIndex) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex + 1 < totalQuestions) {
      setRetryCount(0); // Reset retry count for the next question
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setSessionFinished(true);
    }
  };

  const handleFinishSession = () => {
    const finalScore = Math.round((correctCount / totalQuestions) * 100);
    onFinish(finalScore);
  };

  // --- RENDER: LOADING ---
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <h3 className="text-xl font-bold text-gray-800">
          Kesyon {currentQuestionIndex + 1} / {totalQuestions}
        </h3>
        <p className="text-gray-500 mt-2 text-sm">
          N ap jenere kesyon an (Nivo {getDifficulty(currentQuestionIndex, totalQuestions)})...
        </p>
      </div>
    );
  }

  // --- RENDER: ERROR ---
  if (!currentQuestion && !loading && !sessionFinished) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500 mb-4">Erè koneksyon ak dèlko kesyon an.</p>
        <button onClick={() => setRetryCount(c => c + 1)} className="bg-blue-600 text-white px-4 py-2 rounded">Eseye Ankò</button>
        <button onClick={onCancel} className="text-gray-500 px-4 py-2 ml-2">Anile</button>
      </div>
    );
  }

  // --- RENDER: SUMMARY / FINISHED ---
  if (sessionFinished) {
    const finalScore = Math.round((correctCount / totalQuestions) * 100);
    const passed = finalScore >= 80; // CompTIA requires ~75-80% usually

    return (
      <div className="max-w-xl mx-auto p-6 md:p-8 text-center bg-white rounded-xl shadow-lg mt-10">
        <div className="mb-6">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto text-3xl font-bold border-4 ${passed ? 'border-green-500 text-green-600 bg-green-50' : 'border-red-500 text-red-600 bg-red-50'}`}>
            {finalScore}%
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {passed ? 'Felisitasyon !' : 'Pa dekouraje, kontinye fòse !'}
        </h2>
        <p className="text-gray-600 mb-6">
          Ou jwenn {correctCount} bon repons sou {totalQuestions}.
          {isExam && !passed && " Pou egzamen ofisyèl la, vize omwen 80%."}
        </p>

        <button 
          onClick={handleFinishSession}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-blue-700 transition-colors w-full md:w-auto"
        >
          Retounen nan Kou a
        </button>
      </div>
    );
  }

  // --- RENDER: QUESTION ---
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 pb-20">
      {/* Progress Header */}
      <div className="mb-6 flex items-center justify-between">
         <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">
           {isExam ? 'Mòd Egzamen' : 'Kwiz Rapid'}
         </span>
         <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
           Kesyon {currentQuestionIndex + 1} / {totalQuestions}
         </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-8">
        <div 
          className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
          style={{ width: `${((currentQuestionIndex) / totalQuestions) * 100}%` }}
        ></div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8">
          <p className="text-lg md:text-xl text-gray-800 font-medium mb-8 leading-relaxed">
            {currentQuestion?.question}
          </p>

          <div className="space-y-3">
            {currentQuestion?.options?.map((option, idx) => {
              let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all relative ";
              if (showResult) {
                if (idx === currentQuestion?.correctAnswerIndex) {
                  btnClass += "border-green-500 bg-green-50 text-green-900 font-bold pl-12";
                } else if (idx === selectedOption) {
                  btnClass += "border-red-500 bg-red-50 text-red-900 pl-12";
                } else {
                  btnClass += "border-gray-100 text-gray-400 opacity-50";
                }
              } else {
                btnClass += selectedOption === idx 
                  ? "border-blue-500 bg-blue-50 text-blue-900 font-semibold" 
                  : "border-gray-200 hover:border-blue-300 hover:bg-gray-50 text-gray-700";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={showResult}
                  className={btnClass}
                >
                  {showResult && idx === currentQuestion?.correctAnswerIndex && (
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600 text-xl">✓</span>
                  )}
                  {showResult && idx === selectedOption && idx !== currentQuestion?.correctAnswerIndex && (
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 text-xl">✕</span>
                  )}
                  {!showResult && (
                    <span className={`inline-block w-6 font-bold mr-2 ${selectedOption === idx ? 'text-blue-600' : 'text-gray-400'}`}>
                      {String.fromCharCode(65 + idx)}.
                    </span>
                  )}
                  {option}
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className={`mt-8 p-5 rounded-lg border-l-4 ${selectedOption === currentQuestion?.correctAnswerIndex ? 'bg-green-50 border-green-500 text-green-900' : 'bg-red-50 border-red-500 text-red-900'}`}>
              <h4 className="font-bold mb-2 text-sm uppercase tracking-wide">
                {selectedOption === currentQuestion?.correctAnswerIndex ? 'Esplikasyon' : 'Koreksyon'}
              </h4>
              <p className="text-base leading-relaxed">{currentQuestion?.explanation}</p>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center sticky bottom-0">
          <button onClick={onCancel} className="text-gray-500 font-medium px-4 py-2 hover:text-gray-700 text-sm">
            Abandone
          </button>
          
          {!showResult ? (
            <button 
              onClick={handleSubmit} 
              disabled={selectedOption === null}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-transform active:scale-95"
            >
              Valide
            </button>
          ) : (
            <button 
              onClick={handleNext}
              className="bg-gray-900 text-white px-8 py-3 rounded-lg font-bold shadow-md hover:bg-gray-800 transition-transform active:scale-95 flex items-center"
            >
              {currentQuestionIndex + 1 === totalQuestions ? 'Wè Rezilta yo' : 'Kesyon Swivan'}
              {currentQuestionIndex + 1 !== totalQuestions && <span className="ml-2">&rarr;</span>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizModule;