import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { HiOutlineCode } from "react-icons/hi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <HiOutlineCode className="text-2xl text-blue-400" />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Yousuf.dev
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Frontend Developer passionate about creating beautiful and functional web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "Skills", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item.toLowerCase());
                      if (element) element.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-400 hover:text-white transition text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:yousuf.bin.nazib@email.com"
                  className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2"
                >
                  <FaEnvelope className="text-blue-400" /> Email
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2"
                >
                  <FaGithub className="text-blue-400" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2"
                >
                  <FaLinkedin className="text-blue-400" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex items-end justify-end">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700 transition border border-zinc-700"
            >
              Back to Top ↑
            </motion.button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-zinc-800">
          <p className="text-gray-500 text-sm text-center flex items-center justify-center gap-1">
            © {currentYear} Md Yousuf Bin Nazib. All rights reserved.
            <span className="flex items-center gap-1 ml-2">
              Made with <FaHeart className="text-red-500 text-xs" /> using React & Tailwind
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}