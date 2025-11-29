import React from "react";
import { AiFillLock } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

const SessionCard = ({ session, speaker }) => {

  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-red-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Event Header with linear */}
      <div className="relative bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 p-4 sm:p-6">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-30"></div>

        {/* Status Badge */}
        <div className="relative flex justify-between items-start mb-4">
          {
            session.isOpen ?
              <span className="inline-flex items-center gap-1.5 bg-linear-to-r from-green-500 to-teal-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                Open for Registration
              </span>
              :
              <span className="inline-flex items-center gap-1.5 bg-linear-to-r from-gray-500 to-slate-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                <AiFillLock className="w-3 h-3" />
                Closed
              </span>
          }
        </div>

        {/* Event Title */}
        <h2 className="relative text-lg sm:text-xl font-bold text-slate-900 mb-2 leading-tight line-clamp-2">
         {session.name}
        </h2>
        <p className="relative text-xs sm:text-sm text-slate-600 font-medium line-clamp-2">
          {session.description}
        </p>
      </div>

      {/* Event Details */}
      <div className="p-4 sm:p-6 space-y-3">
        {/* Speaker Info */}
        <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
          <img
            src={
                speaker.find(s=>s.id === session.speakerId)?.image || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV4UlS1Ehv87B7_HRdQWlKz8Jw13A0zxuiuQ&s"
              }
            alt="Dr. Jagotamoy Das"
            className="w-20 h-20 rounded-full border-2 border-blue-500 shadow-md object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">
              {
                speaker.find(s=>s.id === session.speakerId)?.name || 'Speaker Name'
              }
            </p>
            <p className="text-xs text-slate-600 truncate">
              {
                 speaker.find(s=>s.id === session.speakerId)?.designation || 'Speaker designation'
              }
            </p>
          </div>
        </div>

        {/* Event Meta Information */}
        <div className="space-y-2.5">
          {/* Date */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-linear-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">Date</p>
              <p className="text-sm font-bold text-slate-900">
                {
                  session.startTime.split('T')[0]
                }
              </p>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-linear-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 font-semibold">Time</p>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <p className="text-sm font-bold text-slate-900">
                  {
                    `${session.startTime.split('T')[1].slice(0,5)} - ${session.endTime.split('T')[1].slice(0,5)}`
                  }
                </p>
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  (BD Time)
                </span>
              </div>
            </div>
          </div>

          {/* Platform */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-linear-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">Platform</p>
              <p className="text-sm font-bold text-slate-900 truncate">Zoom</p>
            </div>
          </div>

          {/* Registration Fee */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-linear-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-semibold">
                Registration Fee
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  {
                    session.registrationFee === 0 ? 'Free' : session.registrationFee + ' TK'
                  }
                </span>
                
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Badge */}
        <div className="flex items-center gap-2 bg-linear-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-2.5">
          <svg
            className="w-4 h-4 text-yellow-600 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-xs font-bold text-yellow-800">
            Certificate Available
          </span>
        </div>

        {/* Action Button */}
      
          {
            (session.isOpen && new Date(session.startTime) > new Date()) ? (
              <button className="relative w-full bg-linear-to-r from-red-500 via-pink-500 to-purple-500 hover:from-red-600 hover:via-pink-600 hover:to-purple-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all transform hover:scale-105 hover:shadow-2xl group overflow-hidden">
                {/* Animated Background Shine */}
                <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>

                {/* Content */}
                <svg
                  className="w-5 h-5 relative z-10 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                <span className="relative z-10 group-hover:tracking-wider transition-all duration-300" onClick={()=>{navigate(`/session/${session.id}`)}}>
                  View Details
                </span>

                {/* Pulse Ring */}
                <span className="absolute inset-0 rounded-xl bg-linear-to-r from-red-400 via-pink-400 to-purple-400 opacity-0 group-hover:opacity-100 animate-ping"></span>
              </button>
            ) : (
              <button disabled className="w-full py-3 rounded-xl bg-gray-300 text-gray-700 font-semibold">Registration Closed</button>
            )
          }
      </div>
    </div>
  );
};

export default SessionCard;