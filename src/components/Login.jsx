import TextField from "@mui/material/TextField"
import { authContext } from "../AuthContext"
import { useContext } from "react"
import axios from "axios"
import Button from "@mui/material/Button"
import { useState } from "react"

import { useNavigate } from "react-router-dom"


const Login = () => {
    const { user, setUser } = useContext(authContext)

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const sendLogin = async (event) => {
        event.preventDefault()


        try {
            const result = await axios.post("http://localhost:8000/api/auth/login", {
                email, password
            }, { withCredentials: true })

            setUser(result.data)

            navigate("/")
        }

        catch (err) {
            console.log(err)
        }

    }

    return <>
        <form style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "320px",
            margin: "100px auto"
        }}
            onSubmit={sendLogin}>
            <TextField fullWidth onChange={(event) => setEmail(event.target.value)} placeholder="email"></TextField>
            <TextField fullWidth onChange={(event) => setPassword(event.target.value)} placeholder="password"></TextField>
            <Button variant="contained" type={"submit"}> Login  </Button>
        </form>
    </>
}

export default Login