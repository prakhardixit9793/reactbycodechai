import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client'
import {Route ,RouterProvider } from 'react-router-dom'
import  { createBrowserRouter, createRoutesFromElements} from'react-router-dom';

import Navigation from './components/Navigation/Navigation.jsx';
import './index.css'
import App from './App.jsx'
import Contact from './components/Contact/Contact'
import About from './components/About/About'
import Main from './components/Main/Main';
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/'
    element={<App/>}
    >
      <Route path=""
      element={<Main/>}
      />
      <Route 
      path='/about' 
      element={<About/>}
      />
      <Route 
      path='/contact' 
      element={<Contact/>}
      />

     
    </Route>
  )
)
ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)



