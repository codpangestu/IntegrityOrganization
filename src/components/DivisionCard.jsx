import React from 'react';

const DivisionCard = ({ division }) => {
  const Icon = division.icon;

  return (
    <div className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-emerald-500/50 rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(16,185,129,0.1)]">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-4 bg-emerald-900/20 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
          <Icon className="text-emerald-500 w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
          {division.name}
        </h3>
      </div>
      
      <p className="text-gray-400 mb-8 leading-relaxed">
        {division.description}
      </p>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-emerald-500 uppercase tracking-wider mb-3">Tugas Pokok & Fungsi</h4>
          <ul className="space-y-2">
            {division.tupoksi.map((item, index) => (
              <li key={index} className="flex items-start text-gray-300">
                <span className="text-emerald-500 mr-2 mt-1">•</span>
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 mt-6">
          <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Program Kerja
          </h4>
          <ul className="space-y-2 mb-2">
            {division.proker.map((item, index) => (
              <li key={index} className="text-sm text-gray-400 flex items-center">
                <span className="text-gray-600 mr-2">-</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DivisionCard;
