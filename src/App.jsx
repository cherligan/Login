import { Routes, Route } from 'react-router-dom';
import "./App.css"
import "./index.css"

import "./styles/reset.css"
import "./styles/globals.css"
import "./styles/variables.css"
import { LoginPage } from './Pages/login/LoginPage';
import { HomePage } from './Pages/HomePage';
import { PrivateRouter } from './router/PrivateRouter';
import { PrivateLayout } from './layout/PrivateLayout';
import { useMemo } from 'react';

import appData from './sdui/app.json'
import { Renderer } from './sdui/Renderer';

export default function App() {

  const routes = useMemo(() => appData.children.map(({ type, href, children }) => (
    <Route key={href} path={href} element={<Renderer data={{ type, href, children }} />} />
  )), [])

  return (
    <>
    <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='login' element={<LoginPage />} />
        <Routes element={<PrivateRouter/>}>
          <Route element={<PrivateLayout/>}>
            {routes}
          </Route>
        </Routes>
    </Routes>
    </>
  )
}