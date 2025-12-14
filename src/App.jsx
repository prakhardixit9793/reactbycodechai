import Navigation from './components/Navigation/Navigation.jsx';
import {Outlet } from 'react-router-dom';
import Main from './components/Main/Main.jsx';
import About from './components/About/About.jsx';




// export default function App() {
//   return (
//     <> 
//    <Navigation/>
   
   
//     <Outlet/>

//     </>
// )
// }
export default function App() {
  return (
    // Add "flex" here to put children side-by-side
    <div className="flex"> 
      <Navigation/>
      
      {/* Add w-full so the page content takes remaining width */}
      <div className="w-full">
        <Outlet/>
      </div>
    </div>
  )
}
  
