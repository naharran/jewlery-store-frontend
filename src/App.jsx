import { useState,useContext } from 'react'
import Products from './components/Products'
import {Routes, Route} from "react-router-dom"
import CreateProduct from "./components/CreateProduct"
import Navigation from "./components/Navigation"
import './App.css'
import SignUp from './components/Signup'
import { authContext } from './AuthContext'
import Login from "./components/Login"
import AuthGuard from './components/AuthGuard'

function App() {

  const {user, setUser} = useContext(authContext)

  return (
    
    <>
    <Navigation/>
        <Routes>
            <Route path="/" element={
              <AuthGuard>
                <Products/>
              </AuthGuard>
              }/>
            <Route path="/signup" Component={SignUp}/>
            <Route path="/create" element={
              <AuthGuard>
                <CreateProduct/>
              </AuthGuard>
              }/>
            <Route path="/login" Component={Login}/>
        </Routes>
    </>
  )
}


// function WriteHelloWorld(props){
//   return <div>
//     {props.children}
//   </div>
// }

export default App
