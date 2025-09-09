import * as React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold">Company</div>
          <nav className="hidden md:flex gap-4 text-sm text-gray-600">
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/chat" className="hover:underline">Chat</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500">rp@gmail.com</div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
