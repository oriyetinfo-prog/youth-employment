import axios from 'axios';
import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { SessionContext } from '../../Context/SessionContext';
import { SpeakerContext } from '../../Context/SpeakerContext';
import AllSpeakerModal from './AllSpeakerModal/AllSpeakerModal';
import { AiOutlineClose } from 'react-icons/ai';

const AddSession = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { setSession } = useContext(SessionContext);
    const { speaker } = useContext(SpeakerContext);
    const [speakerId, setSpeakerId] = useState(0);

    // Find selected speaker data
    const selectedSpeaker = speaker.find(s => s.id === speakerId);

    const onSubmit = (data) => {
        // console.log('Form Data:', data);



        const sessionData = {
            name: data.sessionName,
            category: data.category,
            description: data.description,
            tagline: data.tagline,
            image: data.sessionImage,

            // later replace with speaker.id
            speakerId: speakerId,

            // Time fields
            startTime: new Date(`${data.sessionDate}T${data.startTime}`),
            endTime: new Date(`${data.sessionDate}T${data.endTime}`),

            registrationFee: parseInt(data.registrationFee),
            seats: parseInt(data.totalSeats),

            platform: data.platform,
            meetingLink: data.meetingLink,

            isOpen: data.registrationStatus === "true",

            slug: data.sessionName.toLowerCase().replace(/ /g, "-") + "-" + Date.now(),

            tags: data.tags ? [data.tags] : [],

            createdBy: null,
            updatedBy: null
        };

        console.log(sessionData);


        const session = axios.post(`${import.meta.env.VITE_SERVER}/api/session`, sessionData)
            .then(response => {

                console.log('Session created successfully:', response.data);
                console.log(session);

                setSession(prevSessions => [...prevSessions, response.data.data]);

            })
            .catch(error => {
                console.error('Error creating session:', error);
            });

    };




    return (
        <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl space-y-8">
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2 className="text-3xl font-bold text-gray-800 text-center">Create New Session</h2>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                        <label className="block font-semibold mb-1">Session Name</label>
                        <input type="text" className="w-full p-3 border rounded-xl" placeholder="e.g. AI Masterclass" {...register('sessionName', { required: 'Session name is required' })} />
                        {errors.sessionName && <span className="text-red-500 text-sm">{errors.sessionName.message}</span>}
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">Category</label>
                        <input type="text" className="w-full p-3 border rounded-xl" placeholder="e.g. Tech, Skill Development" {...register('category', { required: 'Category is required' })} />
                        {errors.category && <span className="text-red-500 text-sm">{errors.category.message}</span>}
                    </div>

                    <div className="md:col-span-2">
                        <label className="block font-semibold mb-1">Description</label>
                        <textarea className="w-full p-3 border rounded-xl h-28" placeholder="Write about this session..." {...register('description', { required: 'Description is required' })}></textarea>
                        {errors.description && <span className="text-red-500 text-sm">{errors.description.message}</span>}
                    </div>

                    <div className="md:col-span-2">
                        <label className="block font-semibold mb-1">Tagline</label>
                        <textarea className="w-full p-3 border rounded-xl h-28" placeholder="Write about this session..." {...register('tagline', { required: 'tagline is required' })}></textarea>
                        {errors.tagline && <span className="text-red-500 text-sm">{errors.tagline.message}</span>}
                    </div>

                    <div className='mb-5'>
                        <label className="block font-semibold mb-1">Session Image URL</label>
                        <input type="text" className="w-full p-3 border rounded-xl" placeholder="https://image-link.jpg" {...register('sessionImage')} />
                    </div>

                    <div className='mb-5'>
                        <label className="block font-semibold mb-1">Tags (comma separated)</label>
                        <input type="text" className="w-full p-3 border rounded-xl" placeholder="ai, coding, workshop" {...register('tags')} />
                    </div>

                </div>


                <div className="p-6 border rounded-2xl bg-gray-50 mb-5">
                    <h3 className="text-xl font-semibold mb-4">Schedule</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div>
                            <label className="block font-semibold mb-1">Date</label>
                            <input type="date" className="w-full p-3 border rounded-xl" {...register('sessionDate', { required: 'Date is required' })} />
                            {errors.sessionDate && <span className="text-red-500 text-sm">{errors.sessionDate.message}</span>}
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">Start Time</label>
                            <input type="time" className="w-full p-3 border rounded-xl" {...register('startTime', { required: 'Start time is required' })} />
                            {errors.startTime && <span className="text-red-500 text-sm">{errors.startTime.message}</span>}
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">End Time</label>
                            <input type="time" className="w-full p-3 border rounded-xl" {...register('endTime', { required: 'End time is required' })} />
                            {errors.endTime && <span className="text-red-500 text-sm">{errors.endTime.message}</span>}
                        </div>

                    </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
                    <div>
                        <label className="block font-semibold mb-1">Platform</label>
                        <select className="w-full p-3 border rounded-xl" {...register('platform', { required: 'Platform is required' })}>
                            <option value="">Select Platform</option>
                            <option>Zoom</option>
                            <option>Google Meet</option>
                            <option>Microsoft Teams</option>
                            <option>Offline</option>
                            <option>Others</option>
                        </select>
                        {errors.platform && <span className="text-red-500 text-sm">{errors.platform.message}</span>}
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">Meeting Link</label>
                        <input type="text" className="w-full p-3 border rounded-xl" placeholder="https://zoom.us/..." {...register('meetingLink')} />
                    </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">

                    <div>
                        <label className="block font-semibold mb-1">Registration Fee</label>
                        <input type="number" className="w-full p-3 border rounded-xl" placeholder="0 for free" {...register('registrationFee')} />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">Total Seats</label>
                        <input type="number" className="w-full p-3 border rounded-xl" {...register('totalSeats', { required: 'Total seats is required' })} />
                        {errors.totalSeats && <span className="text-red-500 text-sm">{errors.totalSeats.message}</span>}
                    </div>

                </div>


                <div>
                    <label className="block font-semibold mb-1">Registration Status</label>
                    <select className="w-full p-3 border rounded-xl" {...register('registrationStatus', { required: 'Status is required' })}>
                        <option value="true">Open</option>
                        <option value="false">Closed</option>
                    </select>
                    {errors.registrationStatus && <span className="text-red-500 text-sm">{errors.registrationStatus.message}</span>}
                </div>

                <div>
                    <label className="block font-semibold mb-3">Speaker</label>
                    
                    {speakerId === 0 ? (
                        <button 
                            type="button" 
                            className="w-full btn btn-neutral text-white p-4 rounded-xl text-lg font-semibold"
                            onClick={() => { document.getElementById('my_modal_5').showModal() }}
                        >
                            🎤 Select Speaker
                        </button>
                    ) : selectedSpeaker && (
                        <div className="bg-linear-to-r from-indigo-50 to-purple-50 border-2 border-indigo-300 rounded-xl p-6 flex items-center gap-4 relative">
                            {/* Speaker Image */}
                            <div className="w-24 h-24 rounded-full border-4 border-indigo-400 overflow-hidden shrink-0 shadow-lg">
                                <img 
                                    src={selectedSpeaker.image} 
                                    alt={selectedSpeaker.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Speaker Info */}
                            <div className="grow">
                                <h3 className="text-xl font-bold text-gray-800 mb-1">{selectedSpeaker.name}</h3>
                                <p className="text-indigo-600 font-semibold mb-2">{selectedSpeaker.designation}</p>
                                <p className="text-gray-600 text-sm line-clamp-2">{selectedSpeaker.bio || 'No bio available'}</p>
                            </div>

                            {/* Change Button */}
                            <button
                                type="button"
                                className="absolute top-3 right-3 btn btn-sm btn-circle btn-outline hover:btn-error"
                                onClick={() => {
                                    setSpeakerId(0);
                                    document.getElementById('my_modal_5').showModal();
                                }}
                                title="Change Speaker"
                            >
                                <AiOutlineClose className="text-lg" />
                            </button>
                        </div>
                    )}
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl text-lg font-semibold mt-6">
                    Create Session
                </button>

            </form>


            <div className='flex justify-center items-center'>
                <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle w-11/12 sm:w-9/12 h-auto max-h-screen">
                    <div className="modal-box w-full max-w-4xl max-h-screen bg-white rounded-2xl shadow-2xl overflow-auto">
                        <AllSpeakerModal speakerId={speakerId} setSpeakerId={setSpeakerId}></AllSpeakerModal>
                        
                        {/* Close button */}
                        <form method="dialog" className="absolute top-4 right-4">
                            <button className="btn btn-sm btn-circle btn-ghost">✕</button>
                        </form>
                    </div>
                    <form method="dialog" className="modal-backdrop">
                        <button>close</button>
                    </form>
                </dialog>
            </div>
        </div>
    );
};

export default AddSession;