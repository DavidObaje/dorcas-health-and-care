"use client";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-3 gap-8 mb-8">

          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo_transparent.png"
                alt="Mum’s Care Services Logo"
                className="w-10 h-10 object-contain"
/>

              <span className="text-xl font-semibold text-white">
                Dorcas Health and Care
              </span>
            </div>

            <p className="text-gray-400 mb-4">
              Compassionate, professional home care designed to support your loved ones with dignity, comfort, and respect.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">

              <li>
                <button
                  onClick={() => {
                    const el = document.getElementById("about");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-green-400 transition-colors"
                >
                  About Us
                </button>
              </li>

              <li>
                <button
                  onClick={() => {
                    const el = document.getElementById("services");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-green-400 transition-colors"
                >
                  Our Services
                </button>
              </li>

              <li>
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-green-400 transition-colors"
                >
                  Contact
                </button>
              </li>

            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>+01223 650381 </li>
              <li>dorcashealthandcare@gmail.com</li>
              <li>Cambridge, United Kingdom</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Dorcas Health and Care. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
