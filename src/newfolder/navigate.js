import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Reg from './Login'
const navigate = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path='/'element={<Reg/>}> </Route>
            <Route path='/Login'element={<Login/>}></Route>
            <Route path='/Homepage' element={<Homepage/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default navigate