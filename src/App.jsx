import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ViewTasks from './pages/ViewTasks'

const App = () => {
  return (
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/viewTasks' element={<ViewTasks/>}/>
    </Routes>
  )
}

export default App