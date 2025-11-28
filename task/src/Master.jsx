import React from 'react'
import {Routes,Route} from "react-router-dom"
import Login from './component/Login'
import Home from './home'

const Master = () => {
  return (
    <div>
       <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
       </Routes>
    </div>
  )
}

export default Master