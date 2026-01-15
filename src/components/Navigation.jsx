
import {Link} from "react-router-dom"


import { useContext } from "react"
import { authContext } from "../AuthContext"
import axios from "axios"

const Navigation = () =>  {

        const { user, setUser } = useContext(authContext)

        const logout = async() => {
            try{
                const res = await axios.post("http://localhost:8000/api/auth/logout",{}, {withCredentials: true})
                console.log(res)
                setUser(null)
            }
            catch(err){
                console.log(err)
            }
        }
        console.log("user navigation", user)


        console.log(user)
        return <div style={{display:"flex",position:"static", top:"10px", width:"100%", justifyContent:"space-around"}}>
            <Link to="/"> All products </Link>
            <Link to="/create"> Create Product </Link>
            
            { user?.first_name && <h4> Hello {user?.first_name}  </h4>}

            {user?.id && <button onClick={logout}> Logout </button>}
        
        </div>
}

export default Navigation