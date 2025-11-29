import axios from "axios";
import { createContext, useEffect, useState } from "react";


export const SpeakerContext = createContext();

export const SpeakerProvider = ({children})=>{
    const [speaker , setSpeaker] = useState([]);

    useEffect(()=>{
        axios.get(`${import.meta.env.VITE_SERVER}/api/speaker`)
            .then(response => {
                setSpeaker(response.data.data);
                console.log(response.data.data);
            })
            .catch(error => console.error("Error fetching sessions:", error));
    }, [])

    return (
        <SpeakerContext.Provider value={{speaker, setSpeaker}}>
            {children}
        </SpeakerContext.Provider>
    )
}