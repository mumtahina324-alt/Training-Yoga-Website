import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function NavSection() {
  const [open, setOpen] = useState(false);

  return (
    /* top-20 mobile er jonno, md:top-14 desktop er jonno */
    <div className="absolute top-12 md:top-14 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50 transition-all duration-300">
      {/* Navbar Main Container */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/30 rounded-xl px-8 py-2 flex items-center justify-between text-white">
        {/* Logo */}
        <h1 className="font-bold text-lg tracking-tight">LOGO</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-[12px] font-semibold">
          {["HOME", "FEATURES", "ABOUT US", "TRAINING", "TESTIMONIAL"].map(
            (item) => (
              <li
                key={item}
                className="hover:text-[#D7DBDD] cursor-pointer transition-colors"
              >
                {item}
              </li>
            ),
          )}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-[#D7DBDD] text-sm font-medium hover:text-gray-300 transition-colors">
            Log in
          </button>
          <button className="bg-[#D7DBDD] text-black px-6 py-2 rounded-xl text-sm font-bold hover:bg-gray-200 transition-all">
            Sign Up
          </button>
        </div>

        {/* Mobile Toggle Icon */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {open && (
        <div className="mt-3 bg-black/95 backdrop-blur-xl rounded-3xl p-6 text-white md:hidden border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-200">
          <ul className="flex flex-col gap-5 text-center font-medium">
            {["HOME", "FEATURES", "ABOUT US", "TRAINING", "TESTIMONIAL"].map(
              (item) => (
                <li
                  key={item}
                  className="border-b border-white/5 pb-2 hover:text-gray-400"
                >
                  {item}
                </li>
              ),
            )}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <button className="border border-white/30 py-3 rounded-full text-sm font-semibold hover:bg-white/10 transition-all">
              Log in
            </button>
            <button className="bg-white text-black py-3 rounded-full text-sm font-bold shadow-lg active:scale-95 transition-all">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
