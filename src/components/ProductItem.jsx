
import axios from "axios"
import {useContext} from "react"
import { authContext } from "../AuthContext"
const ProductItem =  (props) => {

    const {user} = useContext(authContext)

    const productItem = props.product

    async function deleteProduct(){
            await axios.delete(`http://localhost:8000/api/products/${productItem.id}`, {withCredentials:true})
            props.onDelete(productItem.id)
    }

    async function editProduct(){
        props.onEdit(productItem)
    }

    return <div style={{width:300, margin:"20px"}}>
        <h3>{productItem.name}</h3>
        <p dir="rtl">{productItem.description}</p>
        <img style={{width:"200px",height:"200px"}} src={productItem.image}/>
        
        
        {
            user?.role === "admin" && 
            <button onClick={deleteProduct}> Delete product </button>
        }

            {
            user?.role === "admin" && 
            <button onClick={editProduct}> Edit product </button>
        }

    </div>
    

}

export default ProductItem