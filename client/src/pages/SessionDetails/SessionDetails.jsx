import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SessionContext } from '../../Context/SessionContext';
import {
    AiOutlineCalendar,
    AiOutlineClockCircle,
    AiOutlineVideoCamera,
    AiFillFileText,
    AiOutlineArrowUp,
    AiOutlineCheckCircle,
    AiOutlineTeam
} from "react-icons/ai";
import { FiGlobe, FiShare2 } from "react-icons/fi";
import { HiMail } from "react-icons/hi";
import { MdAccessTime } from "react-icons/md";
import { SpeakerContext } from '../../Context/SpeakerContext';
import RegistrationForm from './RegistrationForm';

const SessionDetails = () => {

    const { id } = useParams();
    const { session } = useContext(SessionContext);
    const { speaker } = useContext(SpeakerContext);
    const data = session?.find(s => s.id.toString() === id);
    const speakerData = speaker?.find(sp => sp.id === data?.speakerId) || {};

   

    // Countdown state
    const [timeLeft, setTimeLeft] = useState({
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00'
    });

    useEffect(() => {
        if (!data?.startTime) return;

        const targetTime = new Date(data.startTime).getTime();

        const interval = setInterval(() => {
            const now = Date.now();
            const diff = targetTime - now;

            if (diff <= 0) {
                setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
                clearInterval(interval);
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            setTimeLeft({
                days: days.toString().padStart(2, '0'),
                hours: hours.toString().padStart(2, '0'),
                minutes: minutes.toString().padStart(2, '0'),
                seconds: seconds.toString().padStart(2, '0'),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [data?.startTime]);

    // Countdown time box component
    const TimeBox = ({ label, value }) => (
        <div className="flex flex-col items-center justify-center bg-linear-to-br from-purple-500 to-pink-500 text-white rounded-lg shadow-lg w-14 h-20 mx-1 font-mono select-none">
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-xs uppercase mt-1">{label}</div>
        </div>
    );

    // Feature Item Component
    const FeatureItem = ({ icon: IconComponent, title, description }) => (
        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg hover:bg-white/80 transition">
            <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                {IconComponent && <IconComponent className="text-white text-xl" />}
            </div>
            <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
                <p className="text-xs text-slate-600">{description}</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-purple-50 py-8">
            {/* Main Card */}
            <div className="bg-white rounded-3xl overflow-hidden mb-4">

                {/* Hero Section */}
                <div className="relative">
                 
                    <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-purple-50 to-pink-50"></div>

                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-20"></div>

                    <div className="absolute top-8 right-12 grid grid-cols-5 gap-2 opacity-20">
                        {Array.from({ length: 15 }).map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 bg-linear-to-br from-blue-500 to-purple-500 rounded-full"
                            ></div>
                        ))}
                    </div>

                    <div className="relative px-6 py-10 sm:px-10 sm:py-14 md:px-14">
                        {/* Top Section */}
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">

                            {/* Logo */}
                            <div className="bg-white rounded-2xl inline-flex items-center justify-center border-2 border-gray-200 shadow-md p-3 max-w-[140px] hover:shadow-lg hover:border-gray-300 transition">
                                <img
                                    src="https://www.researchorbit.org/img/logo3.jpeg"
                                    className="w-full h-auto object-contain hover:scale-105 transition-transform"
                                    alt="Logo"
                                />
                            </div>

                            {/* Countdown */}
                            <div className="flex flex-col items-center">
                                <p className="text-sm font-bold text-slate-600 uppercase tracking-wider mb-2">Session Starts In</p>
                                <div className="flex justify-center gap-2">
                                    <TimeBox label="Days" value={timeLeft.days} />
                                    <TimeBox label="Hours" value={timeLeft.hours} />
                                    <TimeBox label="Minutes" value={timeLeft.minutes} />
                                    <TimeBox label="Seconds" value={timeLeft.seconds} />
                                </div>
                            </div>

                            {/* Accent Line */}
                            <div className="hidden lg:block w-1 h-28 bg-linear-to-b from-red-500 via-pink-500 to-purple-500 rounded-full shadow-lg"></div>
                        </div>

                        {/* Title Section */}
                        <div className="mb-8 max-w-4xl">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 bg-linear-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                                {data?.name}
                            </h1>
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 mb-4">
                                {data?.tagline}
                            </h2>
                            <p className="text-slate-600 text-base leading-relaxed">
                                An outstanding educational session where you will learn from top industry experts.
                            </p>
                        </div>

                        {/* Main Content Grid */}
                        <div className="grid lg:grid-cols-3 gap-8 mb-10">

                            {/* Left Speaker Card */}
                            <div className="lg:col-span-1">
                                <div className="inline-block bg-linear-to-r from-red-500 via-pink-500 to-purple-500 text-white px-5 py-2 rounded-xl text-sm font-bold mb-4 shadow-lg">
                                    ✨ Distinguished Speaker
                                </div>

                                <div className="bg-white/90 backdrop-blur-sm border-2 border-blue-500 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition">

                                    {/* Speaker Image */}
                                    <div className="mb-4">
                                        <img
                                            src={speakerData?.image}
                                            alt={speakerData?.name || "Speaker"}
                                            className="w-full h-56 rounded-2xl border-4 border-blue-500 shadow-lg object-cover"
                                        />
                                    </div>

                                    <h3 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">
                                        {speakerData?.name}
                                    </h3>

                                    <p className="text-sm text-slate-600 font-semibold mb-4 text-center">
                                        {speakerData?.designation}
                                    </p>

                                    <p className="text-sm text-slate-700 leading-relaxed mb-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                                        {speakerData?.description}
                                    </p>

                                    <div className="pt-3 border-t-2 border-slate-200">
                                        <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Topics to Cover:</p>
                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line text-justify">
                                            {data?.description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Event Info */}
                            <div className="lg:col-span-2">

                                {/* Event Details */}
                                <div className="grid grid-cols-2 gap-4 mb-6">

                                    {/* Date */}
                                    <div className="bg-linear-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-2xl p-5 shadow-lg hover:shadow-xl transition">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
                                                <AiOutlineCalendar className="text-white text-2xl" />
                                            </div>
                                            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Date</span>
                                        </div>
                                        <p className="font-bold text-slate-900 text-xl ml-15">
                                            {data?.startTime?.split('T')[0]}
                                        </p>
                                    </div>

                                    {/* Time */}
                                    <div className="bg-linear-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-2xl p-5 shadow-lg hover:shadow-xl transition">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
                                                <AiOutlineClockCircle className="text-white text-2xl" />
                                            </div>
                                            <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Time</span>
                                        </div>
                                        <p className="font-bold text-slate-900 text-sm ml-15">
                                            {data?.startTime?.split('T')[1]?.slice(0, 5)} - {data?.endTime?.split('T')[1]?.slice(0, 5)} <br />
                                            <span className="text-xs font-semibold text-gray-600">(BD Time)</span>
                                        </p>
                                    </div>

                                    {/* Platform */}
                                    <div className="bg-linear-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-2xl p-5 shadow-lg hover:shadow-xl transition">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-12 h-12 bg-linear-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center shadow-md">
                                                <AiOutlineVideoCamera className="text-white text-2xl" />
                                            </div>
                                            <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Platform</span>
                                        </div>
                                        <p className="font-bold text-slate-900 text-xl ml-15">
                                            {`${data?.platform || 'Zoom'}`}
                                        </p>
                                    </div>

                                    {/* Certificate */}
                                    <div className="bg-linear-to-br from-orange-50 to-orange-100 border-2 border-orange-300 rounded-2xl p-5 shadow-lg hover:shadow-xl transition">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-12 h-12 bg-linear-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-md">
                                                <AiFillFileText className="text-white text-2xl" />
                                            </div>
                                            <span className="text-xs font-bold text-orange-700 uppercase tracking-wider">Certificate</span>
                                        </div>
                                        <p className="font-bold text-slate-900 text-sm ml-15">
                                            After Completion
                                        </p>
                                    </div>

                                </div>

                                {/* Features Section */}
                                <div className="bg-linear-to-br from-slate-50 via-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-slate-200 shadow-lg mb-6">
                                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                        <AiOutlineCheckCircle className="text-green-500" />
                                        Why Should You Join This Session?
                                    </h3>

                                    <div className="grid grid-cols-1 gap-3">
                                        <FeatureItem
                                            title="With Certificate"
                                            description="Get recognition after completing the session"
                                        />
                                        <FeatureItem
                                            icon={AiOutlineTeam}
                                            title="Direct Interaction with Experts"
                                            description="Ask your questions during live Q&A"
                                        />
                                        <FeatureItem
                                            icon={MdAccessTime}
                                            title="Completely Free & Online"
                                            description="Learn new skills from the comfort of your home"
                                        />
                                        <FeatureItem
                                            icon={AiOutlineCheckCircle}
                                            title="Recorded Session"
                                            description="Watch the session anytime even if you miss the live"
                                        />
                                    </div>
                                </div>

                                {/* CTA Buttons */}
                                <div className="flex gap-4">
                                    <button
                                        onClick={() =>
                                            document
                                                .getElementById("registration-form")
                                                ?.scrollIntoView({ behavior: "smooth" })
                                        }
                                        className="flex-1 bg-linear-to-r from-red-500 via-pink-500 to-purple-500 hover:from-red-600 hover:via-pink-600 hover:to-purple-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-2xl hover:scale-105 transition-all text-lg"
                                    >
                                        <AiOutlineArrowUp className="text-2xl" />
                                        Register Now
                                    </button>

                                    <button
                                        onClick={() => {
                                            const url = `https://twitter.com/intent/tweet?text=I am joining this amazing session "${data?.name}"&url=${window.location.href}`;
                                            window.open(url, '_blank');
                                        }}
                                        className="bg-white border-2 border-slate-300 hover:border-blue-500 text-slate-700 hover:text-blue-600 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                                    >
                                        <FiShare2 className="text-xl" />
                                        Share
                                    </button>
                                </div>

                                {/* Status Badge */}
                                <div className="text-center mt-4">
                                    <span className="inline-block bg-linear-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse">
                                        🔴 Live Registration Ongoing
                                    </span>
                                </div>

                            </div>
                        </div>

                        {/* What You'll Learn Section */}
                        <div className="bg-linear-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-8 mb-10 border-2 border-indigo-200 shadow-lg">
                            <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                                🎯 What You Will Learn
                            </h3>

                            <div className="grid md:grid-cols-2 gap-4">
                                {[
                                    'Insights from industry experts',
                                    'Practical skills and tips',
                                    'Career development strategies',
                                    'Networking opportunities'
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                                        <div className="w-6 h-6 bg-linear-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center shrink-0">
                                            <span className="text-white text-sm font-bold">✓</span>
                                        </div>
                                        <span className="font-semibold text-slate-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Footer Section */}
                        <div className="border-t-2 border-slate-200 pt-8">
                            <div className="grid md:grid-cols-3 gap-6 items-center">

                                {/* Contact Info */}
                                <div className="flex flex-col gap-3">

                                    <a
                                        href="http://researchorbit.test/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200 hover:bg-blue-100 transition"
                                    >
                                        <FiGlobe className="text-blue-600 text-xl" />
                                        <div>
                                            <p className="text-xs text-slate-600 font-semibold">Website</p>
                                            <p className="text-sm font-bold text-slate-800">researchorbit.org</p>
                                        </div>
                                    </a>

                                    <a
                                        href="mailto:researchorbit2024@gmail.com"
                                        className="flex items-center gap-3 p-3 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 transition"
                                    >
                                        <HiMail className="text-red-600 text-xl" />
                                        <div>
                                            <p className="text-xs text-slate-600 font-semibold">Email</p>
                                            <p className="text-sm font-bold text-slate-800">researchorbit2024@gmail.com</p>
                                        </div>
                                    </a>

                                </div>

                                {/* Quick Links */}
                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                                    <h4 className="font-bold text-slate-800 mb-3">Quick Links</h4>
                                    <ul className="space-y-2 text-sm">
                                        <li><a href="#" className="text-blue-600 hover:underline">❓ Frequently Asked Questions</a></li>
                                        <li><a href="#" className="text-blue-600 hover:underline">📋 Terms & Conditions</a></li>
                                        <li><a href="#" className="text-blue-600 hover:underline">🔐 Privacy Policy</a></li>
                                    </ul>
                                </div>

                                {/* Social Share */}
                                <div className="bg-linear-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                                    <h4 className="font-bold text-slate-800 mb-3">Share</h4>
                                    <div className="flex gap-3">
                                        <button className="w-10 h-10 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center transition">f</button>
                                        <button className="w-10 h-10 bg-sky-500 text-white rounded-lg hover:bg-sky-600 flex items-center justify-center transition">𝕏</button>
                                        <button className="w-10 h-10 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center justify-center transition">in</button>
                                    </div>
                                </div>
                            </div>

                            {/* Copyright */}
                            <div className="text-center mt-8 pt-6 border-t border-slate-200">
                                <p className="text-sm text-slate-600">
                                    © 2024 Research Orbit. All rights reserved.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Registration Form Placeholder */}
            <div id="registration-form" className="max-w-2xl mx-auto mt-50"> <RegistrationForm sessionId={data?.id}/></div>

           
        </div>
    );
};

export default SessionDetails;
