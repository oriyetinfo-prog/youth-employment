import axios from 'axios';
import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { SpeakerContext } from '../../Context/SpeakerContext';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

const AddSpeaker = () => {


    const { register, handleSubmit,  reset,  formState: { errors } } = useForm();
    const { setSpeaker } = useContext(SpeakerContext);

    const onSubmit = (data) => {
        console.log('Form Data:', data);


        const speakerData = {
            name: data.speakerName,
            designation: data.designation,
            image: data.speakerImage,
            website: data.website,
            description: data.description || ""
        };

        console.log(speakerData);

        const speaker = axios.post(`${import.meta.env.VITE_SERVER}/api/speaker`, speakerData)
            .then(response => {
                console.log('Speaker created successfully:', response.data);
                console.log(speaker);
                setSpeaker(item => [...item, response.data.data]);

               if(response.data.success){
                 Swal.fire({
                    title: "speaker has been added",
                    icon: "success",
                    draggable: true
                });

                reset();
               }


               if(!response.data.success){
                Swal.fire({
                    title: response.data.message,
                    icon: "error",
                    draggable: true
                });
               }

        
            })
            .catch(error => {
                console.error('Error creating speaker:', error);
                toast("speaker added failed")

            });
    }


    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="p-6 border rounded-2xl bg-gray-50 mb-5">
                    <h3 className="text-xl font-semibold mb-4">Speaker Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">

                        <div>
                            <label className="block font-semibold mb-1">Speaker Name</label>
                            <input type="text" className="w-full p-3 border rounded-xl" {...register('speakerName', { required: 'Speaker name is required' })} />
                            {errors.speakerName && <span className="text-red-500 text-sm">{errors.speakerName.message}</span>}
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">Designation</label>
                            <input type="text" className="w-full p-3 border rounded-xl" {...register('designation')} />
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">Speaker Image URL</label>
                            <input type="text" className="w-full p-3 border rounded-xl" {...register('speakerImage')} />
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">Website</label>
                            <input type="text" className="w-full p-3 border rounded-xl" placeholder="https://speaker.com" {...register('website')} />
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">Description</label>
                            <input type="text" className="w-full p-3 border rounded-xl" placeholder="Description" {...register('description')} />
                        </div>

                    </div>
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl text-lg font-semibold mt-6">
                    Add this Speaker
                </button>
            </form>
        </div>
    );
};

export default AddSpeaker;