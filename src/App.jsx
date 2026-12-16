// The ADMIN panel is created with "Vite" so as to be able to use a different localhost server port.
// It is created by changing directory to the "admin" folder path on the terminal and then:
// 1. Run "npm create vite@latest ."
// 2. Select "React" as the preferred framework and "JavaScript" as the preferred language variant
// 3. Run "npm install" to install all the dependencies.
// 4. Run "npm run dev" to start the project

// OR 
// 1. Run "npx create-vite ."
// 2. Select "React" as the preferred framework and "JavaScript" as the preferred language variant
// 3. Type "yes" under the section  "Install with npm and start now"
// 4. Run "npm run dev" to start the project

import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/navbar/navbar'
import Admin from './pages/admin/admin'
import { LoginRegContextProvider } from './context/loginreg-context'
import Login from './pages/login/login'
import ForgotPassword from './pages/forgot-pwd/forgot-pwd'
import ProtectedRoute from './components/protected-route';
import {Toaster} from 'react-hot-toast';


function App() {
  return (
    <LoginRegContextProvider>
        <Navbar/>
        <Toaster position='top-center' reverseOrder={false}/>
        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path='/forgot-password' element={<ForgotPassword/>}/>
          <Route path='/admin/*' element={
            <ProtectedRoute>
              <Admin/>
            </ProtectedRoute>
          }/>
        </Routes>     
    </LoginRegContextProvider>        
  )
}

export default App
