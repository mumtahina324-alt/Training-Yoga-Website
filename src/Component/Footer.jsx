import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: [
        "Autocapture",
        "Data Governance",
        "Virtual Events",
        "Virtual Users",
        "Behavioral Analytics",
        "Connect",
      ],
    },
    {
      title: "Explore",
      links: ["Resources", "Blog", "Documents"],
    },
    {
      title: "Community",
      links: ["Community Central", "Support", "Help", "My info"],
    },
    {
      title: "Company",
      links: ["About us", "Partners", "Customers", "Contact us"],
    },
  ];

  return (
    <footer className="bg-[#1a202c] text-gray-400 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Section: Desktop par space barabar karne ke liye justify-between add kiya */}
        <div className="grid grid-cols-2 md:flex md:justify-between gap-12 mb-12">
          {footerSections.map((section, index) => (
            <div key={index} className="min-w-30">
              <h4 className="text-white font-bold mb-6">{section.title}</h4>
              <ul className="space-y-4 text-sm">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section: Line aur Logo */}
        <div className="flex flex-col items-center border-t border-gray-700 pt-12">
          <div className="border border-dashed border-gray-500 px-8 py-3 mb-6 text-white font-bold text-lg tracking-widest">
            LOGO
          </div>

          <p className="text-xs mb-6 uppercase tracking-widest text-gray-500">
            © {new Date().getFullYear()} ABC. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors text-xl">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-white transition-colors text-xl">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white transition-colors text-xl">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white transition-colors text-xl">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
