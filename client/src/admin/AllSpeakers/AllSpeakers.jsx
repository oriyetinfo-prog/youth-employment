import React, { useContext } from 'react';
import { SpeakerContext } from '../../Context/SpeakerContext';
import Card from './AllSpeakersComponent/Card';
import { useNavigate } from 'react-router-dom';

const AllSpeakers = () => {
    const navigate = useNavigate();
    const{speaker} = useContext(SpeakerContext);
    console.log("okay",speaker);
    return (
        <div>
            <div className='gap-5 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3'>
            {
                speaker.map(s=> <Card key={s.id} s={s} />)
            }

            
        </div>
        <div className='flex justify-center mt-5'>
                <button className='btn-neutral btn' onClick={() => navigate('/admin/add-speaker')}>Add Speaker</button>
            </div>
        </div>
    );
};

export default AllSpeakers;