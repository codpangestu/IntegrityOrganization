import React from 'react';
import { divisions } from '../data/divisions';

const Organization = () => {
  const ketua = divisions.find(d => d.id === 'ketua-wakil');
  const staff = divisions.filter(d => d.id !== 'ketua-wakil');

  return (
    <section id="organization" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Struktur Organisasi</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-green-600 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col items-center">
          {/* Ketua Node */}
          {ketua && (
            <div className="relative mb-12">
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 p-6 rounded-2xl shadow-xl hover:border-emerald-500 transition-all duration-300 w-72 text-center relative z-10 group">
                <div className="w-16 h-16 bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600/30 transition-colors">
                  <ketua.icon className="text-emerald-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{ketua.name}</h3>
              </div>
              {/* Connector Line Down */}
              <div className="absolute left-1/2 -ml-[1px] w-[2px] h-12 bg-gray-700 bottom-[-48px]"></div>
            </div>
          )}

          {/* Horizontal Connector */}
          <div className="w-full max-w-4xl h-[2px] bg-gray-700 relative mb-8">
             {/* Vertical Drop Lines */}
             <div className="flex justify-between w-full absolute top-0">
               {staff.map((_, i) => (
                  <div key={i} className="w-[2px] h-8 bg-gray-700"></div>
               ))}
             </div>
          </div>

          {/* Staff Nodes */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 w-full max-w-5xl">
            {staff.map((div) => {
              const Icon = div.icon;
              return (
                <div key={div.id} className="bg-gray-900 border border-gray-800 p-4 rounded-xl text-center hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-900/50 transition-colors">
                    <Icon className="text-gray-400 group-hover:text-emerald-400 w-6 h-6 transition-colors" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-200">{div.name}</h4>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Organization;
