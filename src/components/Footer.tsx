import {
  FaFacebookSquare,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center gap-4 py-8 mt-10 shadow bg-white">
      
      {/* Social Icons */}
      <div className="flex gap-6 text-2xl">
        <a href="#" className="hover:text-blue-600">
          <FaFacebookSquare />
        </a>

        <a href="#" className="hover:text-pink-500">
          <FaInstagram />
        </a>

        <a href="#" className="hover:text-sky-500">
          <FaTwitter />
        </a>

        <a href="#" className="hover:text-blue-700">
          <FaLinkedin />
        </a>
      </div>

      {/* Copyright */}
      <p className="text-sm text-gray-500">
        Copyright ©2026 All rights reserved
      </p>

    </footer>
  );
};

export default Footer;
