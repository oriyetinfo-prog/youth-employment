import React, { useState } from 'react';
import { AiOutlineCheck } from "react-icons/ai";

const Card = ({ s, setSpeakerId }) => {

  const [selected, setSelected] = useState(false);

  const handleSelect = () => {
    const newSelected = !selected;
    setSelected(newSelected);
    
    if (newSelected) {
      setSpeakerId(s.id);
      console.log('Selected speaker:', s.id);
    }

    else{
      setSpeakerId(null);
    }
  }
  
  return (
    <div className="w-full max-w-sm">
      <div 
        onClick={handleSelect}
        className={`bg-white rounded-2xl overflow-hidden transform transition-all duration-300 cursor-pointer relative
          ${
            selected 
              ? 'ring-4 ring-green-500 shadow-2xl scale-105 bg-linear-to-b from-green-50 to-white' 
              : 'shadow-lg hover:shadow-2xl hover:scale-105'
          }
        `}
      >
        {/* Background Gradient */}
        <div className="h-32 bg-linear-to-r from-indigo-500 via-purple-600 to-pink-500"></div>

        {/* Profile Image */}
        <div className="relative -mt-16 flex justify-center mb-3">
          <div className={`w-32 h-32 rounded-full border-8 overflow-hidden transition-all ${
            selected ? 'border-green-400 shadow-2xl' : 'border-white shadow-xl'
          }`}>
            <img 
              src={s.image}
              alt="Profile Picture"
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        {/* Card Content */}
        <div className="pb-6 px-6 text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-2">{s.name}</h2>
          <p className="text-indigo-600 font-semibold text-sm">{s.designation}</p>
        </div>

        {/* Checkmark Badge */}
        {
          selected &&
          <div className="absolute top-4 right-4 w-10 h-10 bg-linear-to-br from-green-400 to-green-600 text-white flex items-center justify-center rounded-full shadow-xl border-2 border-white animate-bounce">
            <AiOutlineCheck className="text-2xl" />
          </div>
        }
      </div>
    </div>
  );
};

export default Card;