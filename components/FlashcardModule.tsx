import React, { useState } from 'react';
import { FLASHCARDS_DATA } from '../constants';

interface Props {
  onCancel: () => void;
}

const FlashcardModule: React.FC<Props> = ({ onCancel }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...new Set(FLASHCARDS_DATA.map(f => f.category))];

  const filteredCards = filter === 'All' 
    ? FLASHCARDS_DATA 
    : FLASHCARDS_DATA.filter(f => f.category === filter);

  const currentCard = filteredCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 200);
  };

  if (filteredCards.length === 0) {
    return <div className="p-6 text-center">Pa gen kat pou kategori sa a.</div>;
  }

  return (
    <div className="max-w-md mx-auto p-4 flex flex-col items-center min-h-[60vh]">
      <div className="w-full flex justify-between items-center mb-6">
         <h2 className="text-xl font-bold text-gray-800">Kat Memwa (Memo)</h2>
         <button onClick={onCancel} className="text-gray-500 hover:text-red-500">Fèmen</button>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => { setFilter(cat); setCurrentIndex(0); setIsFlipped(false); }}
            className={`px-3 py-1 text-xs rounded-full border ${filter === cat ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Card Container */}
      <div 
        className="w-full h-64 perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d shadow-xl rounded-2xl ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front */}
          <div className="absolute w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden border-2 border-blue-50">
            <span className="text-xs uppercase font-bold text-blue-400 mb-2">{currentCard.category}</span>
            <h3 className="text-4xl font-extrabold text-gray-800 text-center">{currentCard.front}</h3>
            <p className="text-gray-400 text-sm mt-4 animate-pulse">Klike pou wè repons lan</p>
          </div>

          {/* Back */}
          <div className="absolute w-full h-full bg-blue-600 rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden rotate-y-180 text-white">
            <span className="text-xs uppercase font-bold text-blue-200 mb-2">Repons</span>
            <p className="text-xl font-bold text-center">{currentCard.back}</p>
          </div>

        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-8">
        <button 
          onClick={handlePrev}
          className="p-4 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors"
        >
          ←
        </button>
        <span className="font-mono text-gray-500">{currentIndex + 1} / {filteredCards.length}</span>
        <button 
          onClick={handleNext}
          className="p-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-colors"
        >
          →
        </button>
      </div>
      
      <p className="mt-6 text-sm text-gray-400 text-center">Ideyal pou memorize Pò yo ak Kòmand yo.</p>
    </div>
  );
};

export default FlashcardModule;