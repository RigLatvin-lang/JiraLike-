import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HomePage from './HomePage.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import LoginPage from './LoginPage.jsx'
import RegisterPage from './RegisterPage.jsx'
import NewProjectPage from './NewProjectPage.jsx'
import ProfilePage from './ProfilePage.jsx'
import { AuthProvider } from './contexts/AuthContext'

const router = createBrowserRouter([
  {
    path:"/",
    element: <HomePage/>
  },
  {
    path:"*", 
    element: <NotFoundPage/>
  },
  {
    path:"/login",
    element: <LoginPage/>
  },
  {
    path:"/register",
    element: <RegisterPage/>
  },
  {
    path:"/NewProjectPage",
    element: <NewProjectPage/>
  },
  {
    path:"/ProfilePage",
    element: <ProfilePage/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router = {router}/>
    </AuthProvider>
  </StrictMode>,
)
