import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import NoteGenPage from './pages/NoteGenPage'
import Preview from './pages/Preview'
import Login from './pages/Login'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='app' element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='notegen/:noteId' element={<NoteGenPage/>}/>
        </Route>

        <Route path='view/:noteId' element={<Preview/>}/>
        <Route path='login' element={<Login/>}/>
      </Routes>
    </>
  )
}

export default App