import React from 'react'
import {Routes,Route} from "react-router-dom"
import Login from './component/Login'
import Home from './home'
import Register from './component/Register'
import Shoe from './component/Shoe'

const Master = () => {
  return (
    <div>
       <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/shoe' element={<Shoe/>}></Route>
       </Routes>
    </div>
  )
}

export default Master