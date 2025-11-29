import React, { useContext, useEffect } from 'react';
import Card from './Card';
import { useNavigate } from 'react-router-dom';
import { SpeakerContext } from './../../../Context/SpeakerContext';

const AllSpeakerModal = ({ speakerId , setSpeakerId }) => {
    const navigate = useNavigate();
    const { speaker } = useContext(SpeakerContext);
    
    // Auto-close modal when speaker is selected
    useEffect(() => {
        if (speakerId) {
            const modalElement = document.getElementById('my_modal_5');
            if (modalElement) {
                modalElement.close();
            }
        }
    }, [speakerId]);
    
    return (
        <div className="w-full h-full">
            <div className="p-8">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Select a Speaker</h2>
                    <p className="text-gray-600">Choose a speaker for this session</p>
                </div>

                {/* Speaker Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-96 overflow-y-auto mb-8'>
                    {
                        speaker.map(s => <Card key={s.id} s={s} setSpeakerId={setSpeakerId} />)
                    }
                </div>

                {/* Action Buttons */}
                <form method="dialog" className="space-y-3">
                    <div className="flex gap-4 justify-center flex-wrap">
                        <button 
                            type="button"
                            className='btn btn-neutral min-w-32' 
                            onClick={() => navigate('/admin/add-speaker')}
                        >
                            + Add Speaker
                        </button>
                        
                        {
                            speakerId ?
                            <button className="btn btn-success min-w-32">✓ Confirm</button>
                            :
                            <button className="btn btn-error min-w-32">✕ Cancel</button>
                        }
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AllSpeakerModal;