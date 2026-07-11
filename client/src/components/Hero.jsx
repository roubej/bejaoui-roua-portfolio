import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex flex-row flex-nowrap items-center gap-5 sm:gap-6">
            <div className="relative shrink-0">
              <div className="absolute inset-0 -z-10 rounded-full bg-blue-500/20 blur-2xl" />
              <img
                src="/profile.jpg"
                alt="Bejaoui Roua profile photo"
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover shadow-2xl ring-4 ring-white/10 bg-white"
                loading="eager"
              />
            </div>

            <div className="text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-none mb-1 sm:mb-2 whitespace-nowrap">
                Bejaoui Roua
              </h1>
              <p className="text-xl sm:text-2xl text-blue-300 leading-tight whitespace-nowrap">
                Business Intelligence Analyst
              </p>
              <a
                href="https://www.linkedin.com/in/roua-bejaoui10"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm sm:text-base text-blue-200 hover:text-white underline underline-offset-4 break-all"
              >
                linkedin.com/in/roua-bejaoui10
              </a>
            </div>
          </div>

          <p className="text-lg text-gray-300 mt-8 mb-8 max-w-3xl mx-auto">
            BI graduate and analyst specialized in data extraction, dashboard design, reporting automation,
            and interactive web solutions built with modern technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projects" className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition text-center">
              View My Work
            </Link>
            <Link to="/contact" className="border-2 border-blue-400 hover:bg-blue-400 hover:text-gray-900 px-8 py-3 rounded-lg font-semibold transition text-center">
              Get In Touch
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-gray-200">
            <a href="tel:+21656781146" className="rounded-full border border-blue-400/40 px-4 py-2 hover:bg-blue-400/10 transition">
              +216 56781146
            </a>
            <a href="tel:+21699999501" className="rounded-full border border-blue-400/40 px-4 py-2 hover:bg-blue-400/10 transition">
              +216 99999501
            </a>
            <a href="mailto:bejaoui.roua2003@gmail.com" className="rounded-full border border-blue-400/40 px-4 py-2 hover:bg-blue-400/10 transition">
              bejaoui.roua2003@gmail.com
            </a>
            <span className="rounded-full border border-blue-400/40 px-4 py-2">
              Bizerte, Tunisia
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
