
import { useContext, useEffect, useState } from "react"
import axios from "axios"
import ProductItem from "./ProductItem";

import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Pagination from "@mui/material/Pagination"

import CreateProduct from "./CreateProduct";

const Products = () => {


    const [products, setProducts] = useState([]);
    const [page,setPage] = useState(1);
    const [editedProduct,setEditedProduct] = useState(null)

    const [categories,setCategories] = useState([])

    const [selectedCategory,setSelectedCategory] = useState(null)
    const [refetchData,setRefetchData] = useState(false)

    function onEditSuccess(){
        setEditedProduct(null)
        setRefetchData(!refetchData)
    }

    useEffect(() => {
        async function getCategories(){
                const repsonse = await axios.get("http://localhost:8000/api/categories", {withCredentials:true})
                const categories = repsonse.data;
                setCategories(categories)
        }

        getCategories()
    },[])


    
    useEffect(() => {
        async function getProducts() {
            let url = `http://localhost:8000/api/products?page=${page}`
            if(selectedCategory){
                url+=`&category=${selectedCategory}`
            }
            const response = await axios.get(url, {withCredentials: true})
            setProducts(response.data)
        }
        getProducts()
    }, [refetchData, page, selectedCategory] )


    function handlePageChange(event, page){
        setPage(page)
    }

    function handleCategoryChange(categoryId){
        setSelectedCategory(categoryId)
    }


    function handleDelete(deleteId) {
        const filteredProducts = products.filter(p => p.id !== deleteId)
        setProducts(filteredProducts)
    }

    function handleEditClick(productDetails){
        console.log(productDetails)
        setEditedProduct(productDetails)
    }

    return <div style={{display:"flex", flexDirection:"column"}}>
        <h1> Product List </h1>
             <div>
                {categories.map( category => 
                <button
                style={{ outline:"none",padding: selectedCategory === category.id? '15px' : '10px', border: selectedCategory === category.id? '1px solid black ' : 'none' }}
                onClick={() => {

                    handleCategoryChange(category.id)
    }}> {category.name} </button>)}
            </div>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", width: "100%" }}>
       
            {
                products.map(p => <ProductItem onEdit={handleEditClick} onDelete={handleDelete} product={p} />)
            }            
            <Modal
                open={editedProduct}
                onClose={() => setEditedProduct(null)}
                aria-labelledby="mֿodal-modal-title"
                aria-describedby="modal-modal-description"

            >
                <Box sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    bgcolor: 'background.paper',
                    width:700,
                    height:550

                }}>
                    <CreateProduct onEditedSuccess={onEditSuccess} product={editedProduct} />
                </Box>

            </Modal>

        </div>

                <Pagination count={10} onChange={handlePageChange} style={{margin:"auto"}} />
    </div>
}



export default Products