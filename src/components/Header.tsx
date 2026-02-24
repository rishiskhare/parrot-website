import React, { useState, useEffect } from "react";
import GithubIcon from "./icons/GithubIcon";

interface NavItem {
  href: string;
  label?: string;
  path?: string;
  external?: boolean;
  icon?: React.ReactNode;
  ariaLabel?: string;
}

interface HeaderProps {
  currentPath?: string;
}

const Header: React.FC<HeaderProps> = ({ currentPath = "" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getNavLinkClass = (path: string) => {
    return currentPath === path ? "!text-handy-pink" : "";
  };

  const navItems = [
    { href: "/download", label: "download", path: "download" },
    { href: "/about", label: "about", path: "about" },
    {
      href: "https://github.com/rishiskhare/parrot",
      icon: <GithubIcon width={20} height={20} className="fill-current" />,
      external: true,
      ariaLabel: "GitHub",
    },
  ];

  return (
    <header
      className="flex justify-between w-full pt-8 pb-4 items-center relative z-50"
      role="banner"
    >
      <a href="/">
        <img src="/parrot-text.webp" alt="Parrot" className="h-10 sm:h-12" />
      </a>

      {/* Desktop Navigation */}
      <div className="hidden sm:flex gap-6 items-center">
        {navItems.map((item, idx) => (
          <a
            key={item.label || item.ariaLabel || idx}
            href={item.href}
            className={`text-handy-text/80 hover:text-handy-text transition-colors font-medium ${item.path ? getNavLinkClass(item.path) : ""}`}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.ariaLabel}
          >
            {item.icon || item.label}
          </a>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="sm:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50 relative"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
      >
        <span
          className={`w-6 h-0.5 bg-handy-text transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
        />
        <span
          className={`w-6 h-0.5 bg-handy-text transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`}
        />
        <span
          className={`w-6 h-0.5 bg-handy-text transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
        />
      </button>

      {/* Mobile Dropdown Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 bg-white/95 backdrop-blur-md z-40 transition-all duration-300 sm:hidden flex flex-col items-center justify-center gap-8 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
      >
        {navItems.map((item, idx) => (
          <a
            key={item.label || item.ariaLabel || idx}
            href={item.href}
            className={`text-2xl font-medium text-handy-text/90 hover:text-handy-pink transition-colors ${item.path ? getNavLinkClass(item.path) : ""} ${item.icon ? "flex items-center gap-2" : ""}`}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            onClick={() => setIsMenuOpen(false)}
            aria-label={item.ariaLabel}
          >
            {item.icon ? (
              <div className="scale-150 p-2">
                {item.icon}
              </div>
            ) : (
              item.label
            )}
          </a>
        ))}
      </div>
    </header>
  );
};

export default Header;
