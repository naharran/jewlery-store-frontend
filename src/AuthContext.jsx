
import { createContext,useState, useEffect } from "react";

import axios from "axios" 


export const authContext = createContext({})



const AuthProvider = (props) => {

    const [user, setUser] = useState() 
    const [loading,setLoading] = useState(true)
    
    
    useEffect(() =>{ 

        async function getUser(){
            try{
            const result = await axios.get("http://localhost:8000/api/auth/me", {withCredentials: true})

            setUser(result.data)
            setLoading(false)
            }
            
            catch(error){
                setUser(null)
                setLoading(false)
            }
        }
        getUser()
    },[])



    return <authContext.Provider value={{ user, setUser, loading, setLoading}}>
        {props.children}
    </authContext.Provider>
}

export default AuthProvider


