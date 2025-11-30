import React from 'react'
import { NavLink,Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className='nav-bar'>
      <Link to='/' className='link'>HomeBar</Link>
      <Link to='/About' className='link'>About</Link>
      <Link to='/Contact' className='link'>Contact</Link>
      <Link to='/Logo' className='hero'>HeroLogo</Link>
      <NavLink to='/User' className='link'>User</NavLink>
    </nav>
  )
}

export default NavBar