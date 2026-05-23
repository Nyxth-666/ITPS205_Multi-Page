import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-1 text-[1.5rem] font-semibold transition ${
      isActive ? "text-black font-bold" : "text-gray-600 hover:text-black"
    }`;

  return (
    <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
      <div className="flex gap-1 bg-white/40 backdrop-blur-md rounded-3xl px-4 py-2 shadow-lg">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/wall-e" className={linkClass}>
          Wall-E
        </NavLink>
        <NavLink to="/eva" className={linkClass}>
          Eva
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          Contact Us
        </NavLink>
      </div>
    </nav>
  );
}
