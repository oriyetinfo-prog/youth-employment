import React from 'react';
import { FaFlask, FaLightbulb, FaHandsHelping } from 'react-icons/fa';

const HeroCards = () => {
  const cards = [
    {
      id: 1,
      icon: <FaFlask className="text-4xl text-indigo-600" />,
      title: "Research",
      description:
        "Advancing knowledge through rigorous inquiry and scientific exploration to address real-world challenges.",
      bgColor: "bg-indigo-50",
    },
    {
      id: 2,
      icon: <FaLightbulb className="text-4xl text-yellow-500" />,
      title: "Innovation",
      description:
        "Fostering creativity and novel solutions that transform ideas into impactful technologies and services.",
      bgColor: "bg-yellow-50",
    },
    {
      id: 3,
      icon: <FaHandsHelping className="text-4xl text-green-600" />,
      title: "Youth Empowerment & Sustainability",
      description:
        "Equipping young leaders with skills and opportunities to drive sustainable development and social change.",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
      {cards.map(({ id, icon, title, description, bgColor }) => (
        <div
          key={id}
          className={`${bgColor} rounded-3xl p-8 shadow-lg flex flex-col items-center text-center hover:shadow-2xl transition-shadow`}
        >
          <div className="mb-6">{icon}</div>
          <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>
      ))}
    </section>
  );
};

export default HeroCards;
