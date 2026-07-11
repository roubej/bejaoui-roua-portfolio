import React, { useState } from 'react';

const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'professional', label: 'Professional' },
  { value: 'ml', label: 'Machine Learning' },
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'bi', label: 'BI' },
  { value: 'java', label: 'Java' },
  { value: 'python-r', label: 'Python & R' },
  { value: 'vbnet', label: 'VB.NET' }
];

const projects = [
  {
    id: 1,
    category: 'professional',
    categoryLabel: 'Professional',
    title: 'Visionseal BI Automation Platform',
    period: 'February 2025 – May 2025',
    context: 'VVC internship project',
    description: 'Automated data extraction from tender-document portals and delivered an interactive BI interface.',
    technologies: ['Supabase', 'Modern Web Technologies', 'SCRUM'],
    highlights: [
      'Automated repetitive document-processing tasks.',
      'Designed an interactive dashboard and UI for end users.',
      'Integrated the full cloud-based system.'
    ]
  },
  {
    id: 2,
    category: 'ml',
    categoryLabel: 'Machine Learning',
    title: 'Heart Attack Prediction System',
    period: 'October 2024 – December 2024',
    context: 'Academic project',
    description: 'Built an SVM model in Python to predict heart disease risk with a real-time Streamlit app.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Streamlit'],
    highlights: [
      'Created preprocessing, feature selection, and training pipelines.',
      'Visualized results with Pandas, Matplotlib, and Seaborn.',
      'Added configurable parameters and instant predictions.'
    ]
  },
  {
    id: 3,
    category: 'web',
    categoryLabel: 'Web',
    title: 'Lost and Found Platform',
    period: '2024',
    context: 'Academic project',
    description: 'Full-stack platform that helps users share and recover lost objects.',
    technologies: ['Node.js', 'Express.js', 'React', 'MongoDB'],
    highlights: [
      'Implemented a modern full-stack architecture.',
      'Enabled object sharing and retrieval workflows.',
      'Used React for the user interface and MongoDB for persistence.'
    ]
  },
  {
    id: 4,
    category: 'web',
    categoryLabel: 'Web',
    title: 'Restaurant Website',
    period: '2024',
    context: 'Academic project',
    description: 'Interactive restaurant site with reservations and real-time menu visualization.',
    technologies: ['React', 'JavaScript', 'CSS'],
    highlights: [
      'Delivered a responsive customer-facing experience.',
      'Added online reservation functionality.',
      'Presented menus in real time.'
    ]
  },
  {
    id: 5,
    category: 'web',
    categoryLabel: 'Web',
    title: 'E-Commerce Platform',
    period: '2024',
    context: 'Academic project',
    description: 'Built a commerce site with shopping cart and inventory management features.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    highlights: [
      'Implemented cart workflows and stock handling.',
      'Focused on a clean and practical product experience.',
      'Designed for scalable full-stack usage.'
    ]
  },
  {
    id: 6,
    category: 'mobile',
    categoryLabel: 'Mobile',
    title: 'Culinary Recipes Application',
    period: '2023',
    context: 'Academic project',
    description: 'Mobile app created in Android Studio to discover, save, and share recipes.',
    technologies: ['Android Studio', 'Java', 'Mobile UI'],
    highlights: [
      'Built a mobile-first recipe browsing experience.',
      'Supported saving and sharing recipes.',
      'Focused on usability and discovery.'
    ]
  },
  {
    id: 7,
    category: 'bi',
    categoryLabel: 'BI',
    title: 'Power BI Sales Dashboard',
    period: 'December 2024',
    context: 'Academic project',
    description: 'Advanced dashboard for sales analysis, customer behavior, and KPI tracking.',
    technologies: ['Power BI', 'Excel', 'SQL'],
    highlights: [
      'Analyzed sales by region, product, and period.',
      'Visualized customer-behavior trends.',
      'Integrated dynamic filters and custom KPIs.'
    ]
  },
  {
    id: 8,
    category: 'java',
    categoryLabel: 'Java',
    title: 'Restaurant Management System',
    period: '2024',
    context: 'Academic project',
    description: 'Java-based system for reservations, orders, inventory tracking, and reporting.',
    technologies: ['Java', 'Database', 'Reporting'],
    highlights: [
      'Managed reservations, orders, and stock.',
      'Generated daily performance reports.',
      'Delivered a full operational workflow.'
    ]
  },
  {
    id: 9,
    category: 'python-r',
    categoryLabel: 'Python & R',
    title: 'Analytics Automation & Predictive Reporting',
    period: '2024',
    context: 'Academic project',
    description: 'Created scripts for analytical automation and predictive business reports.',
    technologies: ['Python', 'R', 'Automation', 'Predictive Analytics'],
    highlights: [
      'Automated repetitive analytical tasks.',
      'Built models to support predictive reporting.',
      'Optimized business processes through scripting.'
    ]
  },
  {
    id: 10,
    category: 'vbnet',
    categoryLabel: 'VB.NET',
    title: 'Inventory Management Application',
    period: '2024',
    context: 'Academic project',
    description: 'Desktop application for stock management with automated reporting features.',
    technologies: ['VB.NET', 'Reporting', 'Inventory Management'],
    highlights: [
      'Tracked inventory and operational stock flows.',
      'Added automated reporting capabilities.',
      'Built for practical desktop use.'
    ]
  }
];

function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((project) => project.category === filter);

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Projects</p>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Portfolio project showcase</h1>
          <p className="text-center text-gray-600 max-w-3xl mx-auto">
            A curated view of the academic, BI, and professional projects included in my CV.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              className={`px-5 py-2 rounded-lg font-semibold transition ${
                filter === option.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-600'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article key={project.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
                    {project.categoryLabel}
                  </span>
                  <span className="text-sm text-blue-100 text-right">{project.period}</span>
                </div>
                <h2 className="text-2xl font-bold mb-1">{project.title}</h2>
                <p className="text-blue-100 text-sm">{project.context}</p>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4">{project.description}</p>

                <ul className="space-y-2 list-disc pl-5 text-gray-700 mb-5">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;