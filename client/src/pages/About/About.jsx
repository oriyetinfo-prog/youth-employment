import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Globe, Target, Lightbulb, Heart, Award, TrendingUp } from 'lucide-react';

export default function AboutOriyet() {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const missions = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Strengthen Research Culture",
      description: "Cultivate a strong scientific and academic ecosystem through seminars, workshops, courses, mentorship programs, and collaborative opportunities."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Empower Youth with Knowledge",
      description: "Provide guidance on scholarships, higher education, research training, career development, and professional growth."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Connect Global Experts",
      description: "Serve as a bridge between Bangladeshi students and the global scientific community by bringing together educators, researchers, and professionals worldwide."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Build Sustainable Initiatives",
      description: "Create educational structures that endure through university partnerships, long-term training programs, and scalable systems."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Ensure Accessibility",
      description: "Make high-quality education accessible to students from all backgrounds, including those with limited resources."
    }
  ];

  const goals = [
    "Build a Knowledge-Driven Community",
    "Train the Next Generation of Researchers",
    "Expand Global-Local Collaboration",
    "Support Higher Education & Career Advancement",
    "Increase Access to Quality Education",
    "Build Sustainable Academic Infrastructure",
    "Foster Leadership, Ethics & Social Responsibility",
    "Develop Specialized Wings Within ORIYET"
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
        <div className={`relative max-w-6xl mx-auto px-6 py-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-400">
              ORIYET
            </h1>
            <p className="text-2xl text-blue-200 mb-2">Organization for Research, Innovation,</p>
            <p className="text-2xl text-blue-200">Youth Empowerment, and Sustainability</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <Target className="w-8 h-8 text-yellow-400" />
              A Story of Hope & Resolve
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed mb-4">
              Every great movement starts with a question. For us, it was simple yet powerful:
            </p>
            <p className="text-xl font-semibold text-yellow-300 mb-4 italic">
              "Why do thousands of brilliant young minds in Bangladesh fall through the cracks?"
            </p>
            <p className="text-lg text-blue-100 leading-relaxed">
              These questions echoed across continents—inside research labs in the United States, classrooms in Europe, offices in Asia, and homes throughout Bangladesh. A group of passionate scientists, scholars, and professionals kept meeting, discussing, and dreaming. This dream became ORIYET—a connected platform where knowledge flows freely, a community that empowers youth, and a movement that rebuilds the research culture of Bangladesh.
            </p>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-linear-to-r from-purple-600/30 to-blue-600/30 backdrop-blur-lg rounded-2xl p-10 border border-purple-400/30 shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <div className="flex items-center gap-4 mb-6">
            <Award className="w-12 h-12 text-yellow-400" />
            <h2 className="text-4xl font-bold text-white">Our Vision</h2>
          </div>
          <p className="text-xl text-white leading-relaxed">
            To build a <span className="font-bold text-yellow-300">globally connected, research-driven generation</span> of Bangladeshi youth who are empowered with knowledge, inspired to innovate, and equipped to shape a sustainable future for Bangladesh. We envision a nation where research is celebrated, collaboration is easy, and young people can thrive—no matter where they come from.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Our Mission</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map((mission, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:border-purple-400/50 transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
              onMouseEnter={() => setActiveSection(index)}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-linear-to-br from-blue-500 to-purple-500 rounded-lg text-white group-hover:scale-110 transition-transform duration-300">
                  {mission.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{mission.title}</h3>
              </div>
              <p className="text-blue-100 leading-relaxed">{mission.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Goals Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Our Goals</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="bg-linear-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-lg p-5 border border-white/20 hover:border-yellow-400/50 transform hover:translate-x-2 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-10 h-10 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>
                <p className="text-lg text-white font-semibold">{goal}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <Users className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Join the Movement</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Be part of a community that's rebuilding Bangladesh's research culture and empowering the next generation of leaders, innovators, and changemakers.
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-purple-900 transform hover:scale-110 transition-all duration-300 shadow-xl">
            Get Involved Today
          </button>
        </div>
      </div>
    </div>
  );
}