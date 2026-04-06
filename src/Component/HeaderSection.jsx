import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from "react-icons/fa";

export default function HeaderSection() {
  return (
    <div className="bg-black text-gray-300 text-[10px] sm:text-xs py-2.5 px-4 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Left Side: Address & Phone (Mobile par row mein rakha hai gap-3 ke sath) */}
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-1.5">
            <FaMapMarkerAlt className="text-gray-400 size-3" />
            <span className="hidden xs:block">256 B Street 45 Newyork</span>
            {/* Choti screen par sirf address ka main part dikhane ke liye hidden/block use kar sakte hain agar space kam ho */}
            <span className="xs:hidden">Newyork, NY</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaPhoneAlt className="text-gray-400 size-2.5" />
            <span>+92 31304754657</span>
          </div>
        </div>

        {/* Right Side: Social Icons (Mobile par hamesha line ke end mein rahenge) */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a href="#" className="hover:text-white transition-colors">
            <FaYoutube size={14} />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <FaInstagram size={13} />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <FaFacebookF size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
