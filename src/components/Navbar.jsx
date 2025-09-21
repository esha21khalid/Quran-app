import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Menu, X } from "lucide-react"; // hamburger + close icon

function Navbar() {
  const [surah, setSurah] = useState([]);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    axios
      .get("https://api.alquran.cloud/v1/surah")
      .then((res) => setSurah(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <nav className="bg-green-900 text-amber-200 shadow px-6 py-3 flex justify-between items-center">
      {/* Logo */}
      <h2 className="font-bold text-2xl font-[Amiri] hover:text-amber-400">
        القرآن الكريم
      </h2>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 font-[Amiri]">
        <Link to="/" className="text-xl hover:text-amber-400">
          Home
        </Link>
        <Link to="/about" className="text-xl hover:text-amber-400">
          About
        </Link>
        <Link to="/contact" className="text-xl hover:text-amber-400">
          Contact
        </Link>
      </div>

      {/* Search Dropdown (Desktop) */}
      <div className="hidden md:block relative">
        <button
          onClick={() => setOpen(!open)}
          className="bg-amber-500 rounded-3xl px-3 py-2 hover:bg-amber-400 text-amber-950"
        >
          Search Surah
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-64 max-h-72 overflow-y-auto bg-green-800 shadow-lg rounded border">
            {surah.map((s) => (
              <Link
                key={s.number}
                to={`/reader/${s.number}`}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 hover:bg-green-500"
              >
                {s.number}. {s.englishName} ({s.name})
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-amber-200 hover:text-amber-400"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-green-950 flex flex-col items-center gap-4 py-4 md:hidden z-50">
          <Link
            to="/"
            className="text-lg hover:text-amber-400"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-lg hover:text-amber-400"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-lg hover:text-amber-400"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>

          {/* Mobile Search */}
          <div className="relative w-full flex justify-center">
            <button
              onClick={() => setOpen(!open)}
              className="bg-amber-500 rounded-3xl px-3 py-2 hover:bg-amber-400 text-amber-950"
            >
              Search Surah
            </button>

            {open && (
              <div className="absolute top-12 w-64 max-h-72 overflow-y-auto bg-green-800 shadow-lg rounded border">
                {surah.map((s) => (
                  <Link
                    key={s.number}
                    to={`/reader/${s.number}`}
                    onClick={() => {
                      setOpen(false);
                      setMenuOpen(false);
                    }}
                    className="block px-3 py-2 hover:bg-green-500"
                  >
                    {s.number}. {s.englishName} ({s.name})
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

