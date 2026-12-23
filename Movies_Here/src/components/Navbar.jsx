import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {
    return (

        <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4 bg-black text-white border-3 border-amber-400">

                <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Movies Here</span>


                <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                        <li>
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-amber-300 font-bold"
                                        : "text-white hover:text-amber-100"
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/favourites"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-amber-300 font-bold"
                                        : "text-white hover:text-amber-100"
                                }
                            >
                                Favourites
                            </NavLink>
                        </li>
                        {/* <li>
                            <a href="#" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Services</a>
                        </li>
                        <li>
                            <a href="#" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Pricing</a>
                        </li>
                        <li>
                            <a href="#" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Contact</a>
                        </li> */}
                    </ul>
                </div>
            </div>
        </nav>

    )
}

export default Navbar