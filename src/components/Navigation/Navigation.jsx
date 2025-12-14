import React from 'react'
import { NavLink } from 'react-router-dom';


function Navigation() {

   const linkClasses = ({ isActive }) =>
  ` font-bold mb-7 px-4 py-3 rounded cursor-pointer transition shadow-md hover:shadow-lg
   ${isActive
     ? 'bg-indigo-500 text-white'
     : 'bg-gray-200 text-gray-700 hover:text-indigo-600'
   }`;

    return (
    <nav>

    
      <div className="w-50 bg-white border-r px-6 py-8 flex flex-col gap-10 sticky top-0 h-screen">
 
        <div className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-transparent bg-clip-text">
          My App
        </div>

        
           <div className="flex flex-col text-gray-200 " >
            <NavLink to='/' className={linkClasses}>Home</NavLink>
            <NavLink to='/about' className={linkClasses}>About</NavLink>
            <NavLink to='/contact' className={linkClasses}>Contact</NavLink>
          </div>

        </div>
      
    </nav>
  );
}
export default Navigation;
