import React from 'react'
import Mainpage from './Component/Mainpage'
import Mealinfo from './Component/Mealinfo'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <Routes>
     <Route path='/' element= {<Mainpage />} />
     <Route path='/:mealid' element= {<Mealinfo />} />
    </Routes>
    
  )
}

export default App