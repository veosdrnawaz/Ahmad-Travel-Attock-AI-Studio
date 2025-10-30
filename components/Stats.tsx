
import React from 'react';

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '10K+', label: 'Happy Pilgrims' },
  { value: '100%', label: 'Licensed & Verified' },
  { value: '24/7', label: 'Customer Support' },
];

const Stats: React.FC = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl md:text-5xl font-bold text-brand-blue-dark">{stat.value}</p>
              <p className="text-sm md:text-base text-slate-500 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
