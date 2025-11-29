import React, { useContext, useEffect, useState } from 'react';
import { SessionContext } from '../../Context/SessionContext';
import SessionCard from './HomeComponents/SessionCard';
import { SpeakerContext } from '../../Context/SpeakerContext';
import Hero from '../../components/Hero/Hero';
import Footer from '../../components/Footer/Footer';
import { Link } from 'react-router-dom';
import HeroCards from './../../components/Hero/HeroCards';
import YouthCard from './HomeComponents/YouthCard';

const Home = () => {
    const { session: sessions } = useContext(SessionContext);
    const {speaker} = useContext(SpeakerContext);
    console.log("speaker at home", speaker);
    const [availableSessions, setAvailableSessions] = useState([]);

    useEffect(() => {
        if (!sessions || sessions.length === 0) return;

        const now = new Date();
        const upcoming = sessions.filter(s => new Date(s.startTime) > now);

        setAvailableSessions(upcoming);
    }, [sessions]); // runs only when sessions update

    return (
        <div className="space-y-12">
            {/* Hero / Banner */}
            {/* <Hero /> */}

            <YouthCard/>

            {/* About ORISEYS */}
            <section className="max-w-7xl mx-auto px-4 py-12 bg-white rounded-xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                        <h2 className="text-3xl font-extrabold mb-4">Organization for Research Innovation Youth Empowerment and Sustainability</h2>
                        <p className="text-slate-700 mb-4">
                            ORISEYS is dedicated to empowering young leaders through research-driven programs, practical skill development,
                            and sustainable community initiatives. We create spaces for innovation, mentorship, and collective impact.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="p-4 bg-indigo-50 rounded-lg">
                                <h4 className="font-semibold">Our Mission</h4>
                                <p className="text-sm text-slate-600">Equip youth with research and entrepreneurship skills for sustainable futures.</p>
                            </div>
                            <div className="p-4 bg-green-50 rounded-lg">
                                <h4 className="font-semibold">What We Do</h4>
                                <p className="text-sm text-slate-600">Workshops, mentorship, research grants, and community projects.</p>
                            </div>
                            <div className="p-4 bg-yellow-50 rounded-lg">
                                <h4 className="font-semibold">Our Values</h4>
                                <p className="text-sm text-slate-600">Inclusivity, integrity, impact, and innovation.</p>
                            </div>
                            <div className="p-4 bg-pink-50 rounded-lg">
                                <h4 className="font-semibold">Get Involved</h4>
                                <p className="text-sm text-slate-600">Volunteer, attend sessions or propose a collaborative project.</p>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <Link to="/about" className="px-5 py-2 rounded-md bg-indigo-600 text-white font-medium hover:bg-indigo-700">Learn More</Link>
                            <Link to="/contact" className="px-5 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50">Contact Us</Link>
                        </div>
                    </div>

                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a7d5b0ecf1f8d2b8b5a2b1a6a2e6a7c"
                            alt="community initiative"
                            className=" rounded-lg shadow-md object-cover h-80 w-full"
                        />
                    </div>
                </div>
            </section>

            {/* Quick Features */}
          <HeroCards/>

            {/* Speakers Preview */}
            <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold">Featured Speakers</h3>
                    <Link to="/speakers" className="text-indigo-600 hover:underline">See all</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {
                        speaker && speaker.length > 0 ?
                            speaker.map(s => (
                                <div key={s.id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center">
                                    <img src={s.image || '/images/default-speaker.jpg'} alt={s.name} className="w-24 h-24 rounded-full mx-auto object-cover mb-3" />
                                    <h4 className="font-semibold">{s.name}</h4>
                                    <p className="text-xs text-slate-500">{s.designation}</p>
                                </div>
                            ))
                        :
                            <p className="text-slate-600">No speakers available yet.</p>
                    }
                </div>
            </section>

            {/* Sessions */}
            <section className="max-w-7xl mx-auto px-4">
                <h1 className='text-3xl font-bold text-center my-8'>Available Sessions</h1>

                <div className='flex justify-between items-center mb-3'>
                    <h2 className='sr-only'>Sessions</h2>
                    <div></div>
                    <a href="/sessions" className='text-indigo-600 hover:underline'>See All</a>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-5 justify-between items-center'>
                        {
                            availableSessions.slice(0,3).map(session => (
                                <SessionCard session={session} speaker={speaker} key={session.id} />
                            ))
                        }
                    </div>
            </section>

            {/* CTA */}
            <section className="bg-linear-to-r from-indigo-600 to-cyan-600 py-12">
                <div className="max-w-7xl mx-auto px-4 text-center text-white">
                    <h3 className="text-2xl font-bold">Join ORISEYS — Be a change maker</h3>
                    <p className="mt-2 opacity-90">Sign up for sessions, volunteer opportunities, and receive project support.</p>
                    <div className="mt-6 flex justify-center gap-4">
                        <Link to="/register" className="px-6 py-3 bg-white text-indigo-700 rounded-md font-semibold">Register</Link>
                        <Link to="/donate" className="px-6 py-3 border border-white rounded-md">Support Us</Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Home;
