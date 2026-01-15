

import { useState, useEffect } from "react"
import axios from "axios"

import TextField from "@mui/material/TextField"
import MenuItem from "@mui/material/MenuItem"
import Select from "@mui/material/Select"
import "./styles/createProduct.css"
import ErrorModal from "./ErrorModal"
import SuccessModal from "./SuccessModal"

const CreateProduct = (props) => {

    const product = props.product || {}

    const [name, setName] = useState(product.name || "")
    const [price, setPrice] = useState(product.price || null)
    const [category, setCategory] = useState(product.category || null)
    const [description, setDescription] = useState(product.description || "")
    const [quantity, setQuantity] = useState(product.quantity || null)
    const [image, setImage] = useState(product.image || null)
    const [size, setSize] = useState(product.size || null)
    const [forGender, setForGender] = useState(product.for_gender || null)

    const [categories, setCategories] = useState([])


    const [errors, setErrors] = useState({})

    const [serverError, setServerError] = useState()
    const [successMessage, setSuccessMessage] = useState()

    const validate = () => {
        let isFormValid = true;
        let newErrors = {}
        if (name === "") {
            isFormValid = false;
            newErrors = { ...newErrors, name: "Name is required" }
        }
        if (price === null || price < 50) {
            isFormValid = false;
            newErrors = { ...newErrors, price: "Please fill price with a value more than 50" }
        }

        setErrors(newErrors)

        return isFormValid
    }



    const sendData = async (event) => {
        event.preventDefault()
        const isFormValid = validate()
        if (!isFormValid) {
            return
        }

        try {
            if (product.id) {
                const result = await axios.put(`http://localhost:8000/api/products/${product.id}`,
                    { name: name, price: price, category: category, description, quantity, image, size, for_gender: forGender },
                    {withCredentials: true}
                )
                setSuccessMessage("Product Edited Successfuly")
                return;
            }
            const result = await axios.post("http://localhost:8000/api/products",
                { name: name, price: price, category: category, description, quantity, image, size, for_gender: forGender }, {withCredentials: true}
            )
            setSuccessMessage("Product Created Successfuly")
        }

        catch(err){
            setServerError(err.message)
        }

    }

    const handleFileChange = async (event) => {

        const file = event.target.files[0]

        const filesFormData = new FormData();

        filesFormData.append("image_file", file)


        const result = await axios.post("http://localhost:8000/api/products/upload-image", filesFormData, {withCredentials: true})

        const url = result.data

        setImage(url)
    }

    useEffect(() => {

        async function getCategories() {
            const result = await axios.get("http://localhost:8000/api/categories")
            const categories = result.data;
            setCategories(categories)
            setCategory(categories[0].id)
        }

        getCategories()

    }, [])



    return <div style={{ width: "100%" }}>

        <form onSubmit={sendData} style={{
            display: "flex", margin: "100px auto", height: "250px",
            justifyContent: "space-between", flexDirection: "column", width: "500px"
        }}>


            <TextField helperText={errors.name} error={errors.name} className="input-field" value={name} onChange={(event) => setName(event.target.value)} placeholder="name" />
            <TextField helperText={errors.price} error={errors.price} className="input-field" value={price} onChange={(event) => setPrice(event.target.value)} type="number" placeholder="price" />
            <Select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map(c => <MenuItem value={c.id}> {c.name} </MenuItem>)}
            </Select>
            <TextField className="input-field" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="description" />
            <TextField className="input-field" value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="quantity" />
            {/* <TextField className="input-field" value={image} onChange={(event) => setImage(event.target.value)} placeholder="Image"/> */}

            <input style={{ margin: "20px"}} type="file" onChange={handleFileChange} />

            <TextField type="number" className="input-field" value={size} onChange={(event) => setSize(event.target.value)} placeholder="size" />
            <Select value={forGender} defaultValue={"Male"} onChange={(event) => setForGender(event.target.value)}>
                <MenuItem selected={true} value={"Male"}> Male </MenuItem>
                <MenuItem value={"Female"}> Female</MenuItem>
            </Select>

            <button> {product.id ? " Edit product" : "Save new product"} </button>

        </form>

        <ErrorModal error={serverError} onClose={() => setServerError(null)} open={serverError} />
        <SuccessModal success={successMessage} onClose={() => {
            if(props.product.id){
                props.onEditedSuccess()
            }
            setSuccessMessage(null)
            
            }} open={successMessage} />

    </div>
}

export default CreateProduct