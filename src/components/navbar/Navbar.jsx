import Container from "../share/Container"
import logo from "../../assets/images/logo.png"
import { NavLink } from "react-router"
import phoneLogo from "../../assets/images/Phone.png"
import cart from "../../assets/images/cart.png"

const Navbar = () => {

    const links = <>
        <li className="text-xl"><NavLink to="/">Home</NavLink></li>
        <li className="text-xl"><NavLink to="/products">Products</NavLink></li>
        <li className="text-xl"><NavLink to="/blog">Blog</NavLink></li>
        <li className="text-xl"><NavLink to="/plantClinic">Plant Clinic</NavLink></li>
    </>

    return (
        <nav className="bg-primary text-primary-content">
            <Container>
                <div className="navbar">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-primary rounded-box z-1 mt-3 w-52 p-2 shadow">
                                {links}
                            </ul>
                        </div>
                        <a href="/" className="flex items-center">
                            <img src={logo} alt="logo" className="overflow-hidden size-[60px] md:size-[85px] -mr-3 md:-mr-6 -mb-2 md:-mb-5" />
                            <span className="text-lx md:text-3xl font-semibold text-white">TriGardening</span>
                        </a>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {links}
                        </ul>
                        <button className="btn bg-secondary shadow border-0 text-secondary-content rounded-[14px] text-xl font-light hover:bg-primary hover:shadow-lg transition-all duration-200"><img src={phoneLogo} alt="Phone Logo" className="size-5" /> Call Now</button>
                        <label className=" border border-[#B7B7B7] rounded-full px-4 flex items-center gap-3 ml-6 py-2">
                            <input type="search" className="focus:outline-0" required placeholder="Search" />
                            <button className="link">
                                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <g
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                        strokeWidth="2.5"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <path d="m21 21-4.3-4.3"></path>
                                    </g>
                                </svg>
                            </button>
                        </label>
                    </div>
                    <div className="navbar-end gap-4">
                        <a className="">
                            <img src={cart} alt="cart Imge" />
                        </a>
                        <a className="">
                            <svg width="26" height="30" viewBox="0 0 26 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <ellipse cx="12.1763" cy="8" rx="7.5" ry="8" fill="white" />
                                <path d="M24.5952 27.3897C25.1737 27.2631 25.5193 26.6615 25.2715 26.1236C24.3897 24.2095 22.8685 22.5269 20.8693 21.2731C18.5189 19.799 15.639 19 12.6763 19C9.71358 19 6.83367 19.799 4.4832 21.2731C2.48401 22.5269 0.962863 24.2095 0.0810201 26.1236C-0.166788 26.6615 0.178816 27.263 0.757338 27.3897L4.11904 28.126C9.75705 29.3607 15.5955 29.3607 21.2335 28.126L24.5952 27.3897Z" fill="white" />
                            </svg>
                        </a>
                    </div>
                </div>
            </Container>
        </nav>
    )
}
export default Navbar