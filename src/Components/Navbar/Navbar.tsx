import { useState } from "react";
import { RiMenu4Fill } from "react-icons/ri";
import { VscClose } from "react-icons/vsc";
import "./Navbar.css";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Ana Səhifə", href: "#home" },
  { label: "Haqqımda və bacarıqlar", href: "#about" },
  { label: "Layihələr", href: "#projects" },
  { label: "Əlaqə", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <a href="#home">Anar Bayramov</a>
      </div>

      {/* Desktop Links */}
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>

      {/* Mobil menyu btn */}
      <button
        className="menu-btn"
        onClick={() => setIsOpen(true)}
      >
        <RiMenu4Fill/>
      </button>

      {/* Mobil Sidebar*/}
      <aside className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setIsOpen(false)}
        >
          <VscClose size={28} />
        </button>

        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </nav>
  );
}
