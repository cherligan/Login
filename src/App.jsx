import { Routes, Route } from 'react-router-dom';
import { useRef, useState } from 'react'
import "./App.css"
import "./index.css"
import { LoginPage } from './Pages/LoginPage';
import { HomePage } from './Pages/HomePage';
import { ProfilePage } from './Pages/ProfilePage';
import { OverviewPage } from './Pages/OverviewPage';
import { PrivateRouter } from './components/PrivateRouter';
import { PrivateLayout } from './components/PrivateLayout';

export default function App() {
  return (
    <>
    <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='login' element={<LoginPage />} />
        <Route element={<PrivateRouter/>}>
          <Route element={<PrivateLayout/>}>
            <Route path='profile' element={<ProfilePage/>}/>
            <Route path='overview' element={<OverviewPage/>}/>
          </Route>
        </Route>
    </Routes>
    </>
  )
}