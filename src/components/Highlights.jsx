import React from 'react';
import { Star, Trophy, Target } from 'lucide-react';

const Highlights = () => {
  const highlights = [
    {
      id: 1,
      title: 'Portal Data Integrasi',
      desc: 'Sistem pendataan anggota digital dan terpusat yang dikembangkan oleh Divisi Database, memudahkan akses dan pencarian data.',
      icon: Target,
      color: 'from-blue-500 to-emerald-500'
    },
    {
      id: 2,
      title: 'INTEGRITY Jurnaling',
      desc: 'Program kerja yang dipegang bagian publikasi dan dokumentasi untuk wadah aspirasi mencurahkan ide dan gagasan, maupun cerita anggota organisasi.',
      icon: Star,
      color: 'from-emerald-400 to-green-600'
    },
    {
      id: 3,
      title: 'E-Library & Arsip',
      desc: 'Digitalisasi data dan dokumentasi kegiatan organisasi untuk transparansi dan kemudahan akses.',
      icon: Trophy,
      color: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <section id="highlights" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-16 md:flex justify-between items-end">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Program Unggulan</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-green-600 rounded-full mb-6"></div>
            <p className="text-gray-400 max-w-xl">
              Inovasi dan kolaborasi melahirkan program-program terbaik untuk mendukung visi dan misi INTEGRITY.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="relative group rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-emerald-500/50 transition-all duration-500 h-72 cursor-pointer">
                {/* Gradient background effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                <div className="p-8 h-full flex flex-col relative z-10">
                  <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="text-emerald-400 w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
