import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FolderKanban, Bell, User, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/firebase";
import { signOut } from "firebase/auth";

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "Notifications", path: "/notifications", icon: Bell },
    { name: "Profile", path: "/profile", icon: User },
  ];

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200 transition-transform group-hover:scale-110 group-active:scale-95">
                S
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-gray-900 leading-none tracking-tight">
                  SDG Monitor
                </span>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">
                  Global Impact
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all",
                  location.pathname === item.path
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <item.icon className={cn("w-4 h-4", location.pathname === item.path ? "text-white" : "text-gray-400")} />
                {item.name}
              </Link>
            ))}
            <div className="w-px h-6 bg-gray-200 mx-2"></div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all flex items-center gap-2.5"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-gray-100 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-xl text-base font-bold flex items-center gap-4 transition-all",
                  location.pathname === item.path
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-white" : "text-gray-400")} />
                {item.name}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100">
              <button
                onClick={handleLogout}
                className="w-full text-left block px-4 py-3 rounded-xl text-base font-bold text-red-500 hover:bg-red-50 flex items-center gap-4 transition-all"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
