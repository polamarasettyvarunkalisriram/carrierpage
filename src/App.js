import { Routes, Route } from "react-router-dom";
import React from 'react'
import Home from './Home'
import Navbar from './Navbar'
import Jobs from './Jobs'

const App = () => {
  return (
    <>  
      <Navbar />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
      </Routes>
    </>
  )
}

export default App