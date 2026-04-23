import { Link } from "react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 to-blue-950 dark:from-gray-900 dark:to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} alt="Shanti Hospital Logo" className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
              <div>
                <div className="text-lg font-bold uppercase tracking-tight">Shanti</div>
                <div className="text-xs text-green-400 dark:text-green-300 font-medium uppercase tracking-widest">Multispeciality</div>
              </div>
            </div>
            <p className="text-sm text-blue-200 dark:text-gray-400 mb-4">
              Delivering world-class healthcare through advanced technology and experienced medical professionals.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-8 h-8 bg-white/10 dark:bg-gray-800 hover:bg-white/20 dark:hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 dark:bg-gray-800 hover:bg-white/20 dark:hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 dark:bg-gray-800 hover:bg-white/20 dark:hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/10 dark:bg-gray-800 hover:bg-white/20 dark:hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/specialities" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-green-400 dark:text-green-300 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm text-blue-200 dark:text-gray-400">Emergency: 06354325257</div>
                  <div className="text-sm text-blue-200 dark:text-gray-400">General: 06354325257</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-green-400 dark:text-green-300 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-200 dark:text-gray-400">info@healthcare.com</div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-400 dark:text-green-300 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-200 dark:text-gray-400">
                  <div className="font-semibold mb-1 underline">Branch 1: Mahadev Nagar</div>
                  Ramji Temple, Near, A-41 , Aashirwad Society, 80 feet Road, Mahadev Nagar Tekra, Ahmedabad, Gujarat 382418
                  <div className="mt-2 font-semibold mb-1 underline">Branch 2: Vastral</div>
                  First Floor, Jay Residency, Vastral Road, opp. Mansarovar Residency, Vastral, Ahmedabad, Gujarat 382418
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-blue-200 dark:text-gray-400 mb-4">
              Subscribe to get latest health tips and updates.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 rounded-lg bg-white/10 dark:bg-gray-800 border border-white/20 dark:border-gray-700 text-white placeholder-blue-300 dark:placeholder-gray-500 focus:outline-none focus:border-green-400 dark:focus:border-green-500"
              />
              <button className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 text-white rounded-lg hover:shadow-lg transition-shadow">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-blue-200 dark:text-gray-400">
              © 2026 Shanti Multispeciality Hospital. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="#" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link to="#" className="text-sm text-blue-200 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}