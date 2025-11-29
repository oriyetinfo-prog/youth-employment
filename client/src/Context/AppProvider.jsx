import { SessionProvider } from "./SessionContext"
import { SpeakerProvider } from "./SpeakerContext"



export const AppProvider = ({children}) =>{
    return(

        <SessionProvider>
            <SpeakerProvider>
            {children}
            </SpeakerProvider>
        </SessionProvider>
    )
}