import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navigationData = [
  {
    "id": 1,
    "name": "Home",
    "path": "/"
  },
  {
    "id": 2,
    "name": "About",
    "path": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "path": "/services"
  },
  {
    "id": 4,
    "name": "Blog",
    "path": "/blog"
  },
  {
    "id": 5,
    "name": "Contact",
    "path": "/contact"
  }
]

const links = navigationData.map(route => <li className="md:mr-10 px-5 py-2 hover:bg-white hover:text-black" key={route.id}><a href={route.path}>{route.name}</a></li>)

const Navbar = () => {

const [tglMenu, setTglMenu] = useState(false);

function handleTglMenu(){
    setTglMenu(!tglMenu);
}
    return (
        <nav className="flex justify-around">

<div className='flex' onClick={handleTglMenu}>
{tglMenu? <X className='md:hidden'></X>:<Menu className='md:hidden'></Menu>}
{/* hidden for medium or bigger screen */}

<ul className={`md:hidden absolute duration-1000
    ${tglMenu? "top-7" : "-top-50"} 
    bg-blue-400 text-black
`}>
    {links}
</ul>

<h3 className='ml-5'>My Navbar</h3>
</div>

<ul className="md:flex hidden">
    {/* by default hidden, but flex for medium or bigger screen */}
    {links}
</ul>

<button className="btn btn-primary">Sign In</button>

        </nav>
    );
};
export default Navbar;