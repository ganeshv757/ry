import React from 'react'
// import Info from "./Info";
import { Route, BrowserRouter,Routes} from 'react-router-dom';
import NavBar from './NavBar';
import HomeBar from './HomeBar';
import About from './About';
import Contact from './Contact';
import User from './User';
import './App.css';
import Logo from './Logo.jsx';



const App = () => {
  return (
    <div>
     {/* <Info/> */}
     <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path='/' element={<HomeBar/>}></Route>
        <Route path='/About' element={<About/>}></Route>
        <Route path='/Contact' element={<Contact/>}></Route>
        <Route path='/User' element={<User/>}></Route>
        <Route path='/Logo' element={<Logo/>}></Route>
      </Routes>

     </BrowserRouter>
    </div>
  )
}

export default App