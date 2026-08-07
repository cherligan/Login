import { Routes, Route } from 'react-router-dom';
import { useRef, useState } from 'react'
import "./App.css"
import "./index.css"

import "./styles/reset.css"
import "./styles/globals.css"
import "./styles/variables.css"
import { LoginPage } from './pages/login/LoginPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { OverviewPage } from './pages/OverviewPage';
import { PrivateRouter } from './router/PrivateRouter';
import { PrivateLayout } from './layout/PrivateLayout';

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