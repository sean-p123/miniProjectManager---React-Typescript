import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar(){
return (
    <nav className="navbar">
        {/* Navbar content will go here */}
        {/**App name, different routes like home, teams, projects*/}
        <div className='navbar-left'>
            <Link to='/' className='logo'>
            miniPM
            </Link>
        </div>
        <div className='navbar-center'>
            <ul className='navbar-links'>
                <li>
                    <Link to='/'>
                        Home
                    </Link>
                </li>
                <li>
                    <Link to='/projects'>
                        Projects
                    </Link>
                </li>
                <li>
                    <Link to='/teams'>
                        Teams
                    </Link>
                </li>
                <li>
                    <Link to='/about'>
                        About
                    </Link>
                </li>
            </ul>
        </div>
        <div className='navbar-right'>
            <ul className='navbar-links'>
            <Link to='/profile'>
                {/* {<i className='fas fa-user'/>} */}
                Profile
            </Link>
            </ul>
        </div>
    </nav>
)
}
export default Navbar;