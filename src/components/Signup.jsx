import { useState } from "react"
import axios from "axios"

import TextField from "@mui/material/TextField"
import MenuItem from "@mui/material/MenuItem"
import Select from "@mui/material/Select"

const SignUp = () => {

    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("")
    const [address, setAddress] = useState("")
    const [gender, setGender] = useState("")
    const [password, setPassword] = useState("")
    const [profileImage, setProfileImage] = useState(null)

    const sendData = async (event) => {
        event.preventDefault()

        await axios.post("http://localhost:8000/api/auth/signup", {
            first_name: firstName,
            last_name: lastName,
            phone,
            email,
            address,
            gender,
            password,         
            profile_image: profileImage
        })
    }

    const handleFileChange = async (event) => {
        const file = event.target.files[0]

        const formData = new FormData()
        formData.append("image_file", file)

        const result = await axios.post(
            "http://localhost:8000/api/users/upload-profile-image",
            formData
        )

        setProfileImage(result.data)
    }

    return (
        <div style={{ width: "100%" }}>
            <form
                onSubmit={sendData}
                style={{
                    display: "flex",
                    margin: "100px auto",
                    gap: "12px",
                    flexDirection: "column",
                    width: "500px"
                }}
            >

                <TextField value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" />
                <TextField value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" />
                <TextField value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" />
                <TextField value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
                <TextField value={address} onChange={e => setAddress(e.target.value)} placeholder="Address" />

                <Select value={gender} onChange={e => setGender(e.target.value)}>
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                </Select>

                <TextField
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Password"
                />
                <input type="file" onChange={handleFileChange} />

                <button>Create user</button>
            </form>
        </div>
    )
}

export default SignUp
