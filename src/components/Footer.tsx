import React from "react";
import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="col-span-1 md:col-span-5">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-100 transition-transform group-hover:scale-110">
                S
              </div>
              <span className="text-2xl font-black text-gray-900 tracking-tight">SDG Monitor</span>
            </Link>
            <p className="text-gray-500 max-w-sm leading-relaxed text-balance">
              Empowering global change through transparent monitoring and collaborative action. Together, we can achieve the 2030 Agenda for Sustainable Development.
            </p>
            <div className="mt-8 flex space-x-5">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"><Github className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div className="col-span-1 md:col-span-2 md:col-start-7">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Platform</h3>
            <ul className="space-y-4">
              <li><Link to="/projects" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Browse Projects</Link></li>
              <li><Link to="/about" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">About SDGs</Link></li>
              <li><Link to="/transparency" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Transparency</Link></li>
              <li><Link to="/contact" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Legal</h3>
            <ul className="space-y-4">
              <li><Link to="/privacy" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-medium text-gray-400">
            &copy; {new Date().getFullYear()} SDG Collaborative Monitor. Built for global impact.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">System Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
