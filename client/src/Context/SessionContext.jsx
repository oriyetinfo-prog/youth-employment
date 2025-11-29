import axios from "axios";
import { createContext, useEffect, useState } from "react";


export const SessionContext = createContext();

export const SessionProvider = ({children})=>{
    const [session , setSession] = useState([]);


   
    useEffect(()=>{
        axios.get(`${import.meta.env.VITE_SERVER}/api/session`)
            .then(response => {
                setSession(response.data.data);
                console.log(response.data.data);
            })
            .catch(error => console.error("Error fetching sessions:", error));
    }, [])

    return (
        <SessionContext.Provider value={{session, setSession}}>
            {children}
        </SessionContext.Provider>
    )
}