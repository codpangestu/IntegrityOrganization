import React from 'react';
import { Mail, MapPin, Camera, MessageCircle, Contact } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-16 pb-8 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          <div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-600 mb-4 inline-block">
              INTEGRITY
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Mewujudkan organisasi yang transparan, kolaboratif, dan profesional. Menjadi wadah bagi seluruh anggota untuk berkembang bersama.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/integrity.generation623_?igsh=MWxvaWNyb3d5bzlu" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition-all transform hover:-translate-y-1">
                <FaInstagram size={20} />
              </a>

            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-emerald-400 transition-colors">Beranda</a></li>
              <li><a href="#organization" className="text-gray-400 hover:text-emerald-400 transition-colors">Struktur Organisasi</a></li>
              <li><a href="#divisions" className="text-gray-400 hover:text-emerald-400 transition-colors">Divisi & Proker</a></li>
              <li><a href="#highlights" className="text-gray-400 hover:text-emerald-400 transition-colors">Program Unggulan</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Kontak Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-400">
                <Contact className="w-5 h-5 text-emerald-500 mr-3 mt-0.5" />
                <span>+62 895-1976-2659 (Akbar)<br />+62 877-3704-7009 (Zahra)</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Mail className="w-5 h-5 text-emerald-500 mr-3" />
                <span>integritygeneration62@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} INTEGRITY Organization. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
