import React, { useState } from "react";
import DaisyNav from "../DaisyNav/DaisyNav";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Products", path: "/products" },
  { id: 5, name: "Contact", path: "/contact" },
];

const NavBarr = () => {
  const [open, setOpen] = useState(false);

  const links = navLinks.map((route) => (
    <DaisyNav key={route.id} route={route}></DaisyNav>
  ));
  return (
    <nav className="flex justify-between  mt-4 max-w-[1280px] mx-auto ">
      <span className="flex gap-2" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul
          className={`md:hidden absolute duration-1000 
          ${open ? "top-10" : "-top-64"}
           bg-amber-400   rounded-3xl `}
        >
          {links}
        </ul>

        <h3>My Navbar</h3>
      </span>
      <ul className="md:flex hidden ">{links}</ul>
      <button>Sign In</button>
    </nav>
  );
};

export default NavBarr;
