import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCapIcon,
  TwitterIcon,
  LinkedinIcon,
  GithubIcon } from
'lucide-react';
export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="bg-indigo-500 p-1.5 rounded-lg">
                <GraduationCapIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                UniPay
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Streamlining student payments and document verification for modern
              universities worldwide.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors">
                
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors">
                
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors">
                
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  For Students
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  For Universities
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  API Status
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Cookie Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-indigo-400 transition-colors">
                  
                  Security
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} UniPay Platform. All rights
            reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-slate-500">
            <span>Designed with precision.</span>
          </div>
        </div>
      </div>
    </footer>);

};