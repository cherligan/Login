import { Routes, Route } from 'react-router-dom';
import { useRef, useState } from 'react'
import "./App.css"
import "./index.css"
import { LoginPage } from './Pages/LoginPage';
import { HomePage } from './Pages/HomePage';
import { ProfilePage } from './Pages/ProfilePage';

export default function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='login' element={<LoginPage />} />
      <Route path='profile' element={<ProfilePage/>}/>
    </Routes>
    </>
  )
}