import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/Home.tsx';


const routes=createBrowserRouter([
  {
    
  path:'/',
  element:<App/>,
  children:[
    {
    path:'/home',
    element:<Home/>
    }
          ]
  }

])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes}/> 
  </StrictMode>,
)
