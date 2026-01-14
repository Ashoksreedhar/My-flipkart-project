import './Nav.css'
import Logo2 from '../assets/images/Logo2.png'
import { FaSearch } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";

function Navbar() {
    return (
        <>
            <nav>
                <div className="logo">
                    <img src={Logo2} alt="" />
                </div>

                <div className="search">
                    <input type="text" placeholder='Search for products brands and more' />
                    <FaSearch className='icons' />
                </div>
                <button className='loginbtn'>Login</button>


                <a href="" className='navlink'>Become a sellar</a>

                <a href="" className="navlink"> More </a>
        
                <MdOutlineShoppingCart className='icons2' />
                <a href="" className="navlink">Cart</a>
            </nav>


            {/* navbar-2 */}

            <nav class="navbar-2">
                <div class="box">
                    <a href="" class="navlink-2 angledownicon-2">Electronics
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">TVs & Appliances
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">MenWomen
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">Baby & Kids
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">Home & Funiture
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">Sports,Books & More
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">Flights
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                    <a href="" class="navlink-2 angledownicon-2">Offer Zone
                        <i class="fa-solid fa-angle-down"></i>
                    </a>
                </div>
            </nav>

        </>

    )
}

export default Navbar;