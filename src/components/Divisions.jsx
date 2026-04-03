import React from 'react';
import DivisionCard from './DivisionCard';
import { divisions } from '../data/divisions';

const Divisions = () => {
  return (
    <section id="divisions" className="py-24 bg-black relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-900/10 rounded-full mix-blend-screen filter blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-900/10 rounded-full mix-blend-screen filter blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Divisi & Program Kerja</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-green-600 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Mengenal lebih dekat setiap divisi di dalam organisasi INTEGRITY beserta tugas pokok dan program kerja unggulan mereka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {divisions.map((division) => (
            <DivisionCard key={division.id} division={division} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Divisions;
