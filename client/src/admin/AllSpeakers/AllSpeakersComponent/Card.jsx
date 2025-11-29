import React from 'react';

const Card = ({ s }) => {
    return (
        <div>
            <div className="w-full max-w-sm">
    {/* <!-- Card --> */}
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300">
      
      {/* <!-- Background Gradient --> */}
      <div className="h-32 bg-linear-to-r from-indigo-500 via-purple-600 to-pink-500"></div>
      
      {/* <!-- Profile Image --> */}
      <div className="relative -mt-16 flex justify-center">
        <div className="w-32 h-32 rounded-full border-8 border-white shadow-xl overflow-hidden">
          <img src={s.image} 
               alt="Profile Picture" 
               className="w-full h-full object-cover" />
        </div>
      </div>

        {/* <!-- Card Content --> */}
      <div className="pt-6 pb-8 px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">{s.name}</h2>
        <p className="text-indigo-600 font-semibold text-lg mt-1">{s.designation}</p>
        
        <p className="text-gray-600 mt-4 leading-relaxed">
          Passionate designer crafting beautiful and user-friendly digital experiences with a love for minimalism and modern aesthetics.
        </p>

        {/* <!-- Social Links / Website --> */}
        <div className="mt-8 flex justify-center gap-4">
          <a href={s.website} target="_blank" 
             className="inline-flex items-center gap-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
            <i className="fas fa-globe"></i>
            <span>Visit Website</span>
          </a>
        </div>

        {/* <!-- Optional Social Icons --> */}
        <div className="mt-6 flex justify-center gap-5 text-gray-500">
          <a href="#" className="hover:text-indigo-600 transition"><i className="fab fa-linkedin-in text-2xl"></i></a>
          <a href="#" className="hover:text-indigo-600 transition"><i className="fab fa-dribbble text-2xl"></i></a>
          <a href="#" className="hover:text-indigo-600 transition"><i className="fab fa-behance text-2xl"></i></a>
          <a href="#" className="hover:text-indigo-600 transition"><i className="fab fa-twitter text-2xl"></i></a>
        </div>
      </div>
    </div>
  </div>
        </div>
    );
};

export default Card;