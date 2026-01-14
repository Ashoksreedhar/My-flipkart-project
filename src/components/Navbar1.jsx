import Logo from '../assets/images/Logo.png'
import { BsCart3 } from "react-icons/bs";
import { BsPersonCircle } from "react-icons/bs";
import { BiDotsVerticalRounded } from "react-icons/bi";
import { CiSearch } from "react-icons/ci";


const Navbar1 = () => {

    return (

        <>
            <nav className='navbar-1'>
                <div className="logo-1">
                    <img src={Logo} alt="" />
                </div>

                <div className="search-1">
                    <input type="text" placeholder="Search for Products, Brands and More" />
                </div>
                <BsPersonCircle className='text-xl font-bold' />
                <button className='loginbtn-1'>Login</button>
                <BsCart3 className='text-xl font-bold' />
                <a href=""  className="navlink-1">
                    cart
                </a>
                <a href="" className="navlink-1">become a Sellar</a>

                <div className="ml-4px">
                    <BiDotsVerticalRounded className='text-xl font-bold ml-4px' />
                </div>

            </nav>



        </>
    )
}
export default Navbar1;