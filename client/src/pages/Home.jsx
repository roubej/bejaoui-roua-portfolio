import React from 'react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '2', label: 'BI internships' },
  { value: '7', label: 'Project tracks' },
  { value: '5', label: 'Leadership roles' },
  { value: '4', label: 'Languages' },
];

const experiences = [
  {
    company: 'TTEI',
    role: 'Stagiaire en BI',
    location: 'Bizerte, Tunisia',
    period: 'July 2024 – August 2024',
    summary: 'Collected, extracted, and transformed data to support analysis and decision-making.',
    highlights: [
      'Created and optimized dashboards and reports using Excel, SQL, and Power BI.',
      'Contributed to dynamic KPI dashboards and analytical models for trend discovery.',
      'Documented analysis workflows and produced guides for project continuity.',
      'Implemented automation scripts to reduce repetitive reporting tasks.'
    ],
    tools: ['Excel', 'SQL', 'Power BI', 'Automation']
  },
  {
    company: 'VVC',
    role: 'Stagiaire en BI',
    location: 'Bizerte, Tunisia',
    period: 'February 2025 – May 2025',
    summary: 'Developed the Visionseal system for document extraction and interactive BI reporting.',
    highlights: [
      'Automated data extraction from tender-document processing portals.',
      'Designed an interactive dashboard and user interface with modern web technologies.',
      'Managed a Supabase cloud database and integrated the complete system.',
      'Applied SCRUM practices throughout the development cycle.'
    ],
    tools: ['Supabase', 'Web Technologies', 'SCRUM', 'BI']
  }
];

const projectTracks = [
  {
    title: 'Machine Learning',
    subtitle: 'Heart Attack Prediction System',
    period: 'October 2024 – December 2024',
    description: 'Built an SVM-based prediction model in Python with a Streamlit interface for real-time testing.',
    items: ['Pandas, Scikit-learn, Matplotlib, and Seaborn pipeline', 'Feature selection and preprocessing workflow', 'Interactive predictions with customizable parameters'],
  },
  {
    title: 'Web Development',
    subtitle: 'Lost and Found, Restaurant, and E-Commerce projects',
    period: '2023 – 2024',
    description: 'Delivered full-stack and front-end applications with modern JavaScript frameworks.',
    items: ['Node.js, Express.js, React, and MongoDB', 'Online reservations and live menus', 'Shopping cart and stock management'],
  },
  {
    title: 'Mobile Development',
    subtitle: 'Culinary Recipes Application',
    period: 'January 2023 – March 2023',
    description: 'Created a mobile app in Android Studio for discovering, saving, and sharing recipes.',
    items: ['Recipe browsing and bookmarking', 'User-friendly mobile interface', 'Sharing-focused experience'],
  },
  {
    title: 'Power BI Dashboards',
    subtitle: 'Sales and customer analytics',
    period: 'December 2024',
    description: 'Designed advanced dashboards with segmentation, trend analysis, and KPI tracking.',
    items: ['Regional, product, and period analysis', 'Customer behavior visualizations', 'Dynamic filters and personalized KPIs'],
  },
  {
    title: 'Java Projects',
    subtitle: 'Restaurant Management System',
    period: '2024',
    description: 'Developed a complete restaurant management solution for operations and reporting.',
    items: ['Reservations, orders, and inventory', 'Daily performance tracking', 'Automated report generation'],
  },
  {
    title: 'Python & R',
    subtitle: 'Analytical scripting and predictive reporting',
    period: '2024',
    description: 'Produced scripts for automating analytical tasks and building predictive reports.',
    items: ['Workflow automation', 'Predictive analytics models', 'Business process optimization'],
  },
  {
    title: 'VB.NET',
    subtitle: 'Inventory Management Application',
    period: '2024',
    description: 'Built a stock-management app with reporting automation for daily operations.',
    items: ['Inventory control features', 'Automated reporting', 'Desktop application delivery'],
  }
];

const skillGroups = [
  {
    title: 'Programming Languages / Frameworks',
    items: ['Python', 'Java', 'C', 'VB.NET', 'HTML', 'CSS', 'JavaScript', 'R', 'PHP', 'Node.js', 'Express.js', 'React']
  },
  {
    title: 'Data Tools',
    items: ['Tableau', 'Power BI', 'Excel']
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'PL/SQL', 'MySQL']
  },
  {
    title: 'Soft Skills',
    items: ['Leadership', 'Communication', 'Adaptability', 'Stress management']
  }
];

const education = [
  {
    degree: 'Licence en Business Intelligence',
    school: 'University of Carthage (ISGB)',
    period: 'July 2025'
  },
  {
    degree: 'Baccalauréat – Computer Science',
    school: 'Lycée de Mateur',
    period: 'June 2022'
  }
];

const leadershipActivities = [
  {
    role: 'Team Lead — Supply and Demand',
    org: 'AIESEC',
    location: 'Bizerte, Tunisia',
    highlights: [
      'Managed a 7-member team and supervised supply and demand operations.',
      'Coordinated with team members to meet project goals and improve performance.',
      'Led initiatives to optimize processes and boost team efficiency.',
      'Handled international relations and collaborated with people from around the world.'
    ]
  },
  {
    role: 'Sales Team Member',
    org: 'AIESEC',
    location: 'Bizerte, Tunisia',
    highlights: [
      'Contributed to the IGV department by generating sales and building partnerships.',
      'Developed strategies to improve engagement and reach department targets.'
    ]
  },
  {
    role: 'Organizing Committee — Hackathon',
    org: 'AIESEC',
    location: 'Bizerte, Tunisia',
    highlights: [
      'Helped organize and execute a successful hackathon.',
      'Collaborated with committee members to ensure smooth event delivery.'
    ]
  },
  {
    role: 'Team Lead — Design',
    org: 'Google Developer Groups (GDG)',
    location: 'Bizerte, Tunisia',
    highlights: [
      'Managed the design department and coordinated design tasks.',
      'Organized design work for DevFest, I/O Extended, and other GDG events.',
      'Delivered high-quality visual solutions in close collaboration with the team.'
    ]
  },
  {
    role: 'Organizing Committee — Pep’Rally x Gig Wave',
    org: 'AIESEC',
    location: 'Bizerte, Tunisia',
    highlights: [
      'Contributed to the organization and execution of a successful conference.',
      'Worked with the committee to ensure smooth event operations.'
    ]
  }
];

const languages = [
  { name: 'English', level: 'Advanced' },
  { name: 'French', level: 'Intermediate' },
  { name: 'Arabic', level: 'Native' },
  { name: 'Korean', level: 'Beginner' }
];

function Home() {
  return (
    <div className="bg-gray-50">
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-md">
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Profile</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Business intelligence graduate focused on data, dashboards, and decision support.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              I combine BI internships, analytical projects, and leadership experience to build solutions
              that transform raw data into clear insights. My background spans SQL reporting, Power BI,
              automation scripts, Python analytics, and modern web applications.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Data extraction', 'Dashboard design', 'Automation', 'Machine learning', 'Web apps'].map((item) => (
                <span key={item} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/contact" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition">
                Contact Me
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 bg-gray-900 text-white p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold mb-6">Quick facts</h3>
            <ul className="space-y-4 text-gray-200">
              <li>2 BI internships in Bizerte, Tunisia</li>
              <li>Projects across ML, web, mobile, BI, Java, Python, R, and VB.NET</li>
              <li>Leadership roles in AIESEC and GDG</li>
              <li>Fluent in data reporting, automation, and interactive dashboarding</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-blue-600">{stat.value}</div>
              <p className="mt-2 text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Experience</p>
            <h2 className="text-4xl font-bold text-gray-900">Professional experience</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {experiences.map((experience) => (
            <article key={`${experience.company}-${experience.period}`} className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{experience.company}</h3>
                  <p className="text-blue-600 font-semibold">{experience.role}</p>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <p>{experience.location}</p>
                  <p>{experience.period}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-5">{experience.summary}</p>
              <ul className="space-y-3 text-gray-700 mb-6 list-disc pl-5">
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {experience.tools.map((tool) => (
                  <span key={tool} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-300 mb-3">Projects</p>
          <h2 className="text-4xl font-bold mb-4">Academic and technical project tracks</h2>
          <p className="text-gray-300 max-w-3xl mb-10">
            My portfolio includes machine learning, BI dashboards, web applications, mobile development,
            and desktop software built across coursework and practical assignments.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectTracks.map((project) => (
              <article key={project.title} className="bg-white text-gray-900 rounded-2xl p-6 shadow-lg">
                <p className="text-sm font-semibold text-blue-600 mb-2">{project.period}</p>
                <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                <p className="text-blue-900 font-medium mb-3">{project.subtitle}</p>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <ul className="space-y-2 list-disc pl-5 text-gray-700">
                  {project.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="max-w-6xl mx-auto px-4 py-16">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Skills</p>
        <h2 className="text-4xl font-bold text-gray-900 mb-10">Technical skills and tools</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <article key={group.title} className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="leadership" className="bg-white py-16 border-y border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Leadership</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-10">Extracurricular activities</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadershipActivities.map((activity) => (
              <article key={activity.role} className="rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{activity.role}</h3>
                    <p className="text-blue-600 font-medium">{activity.org}</p>
                  </div>
                  <p className="text-sm text-gray-500">{activity.location}</p>
                </div>
                <ul className="space-y-3 list-disc pl-5 text-gray-700">
                  {activity.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Education</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Academic background</h2>
            <div className="space-y-4">
              {education.map((item) => (
                <article key={item.degree} className="bg-white rounded-2xl shadow-md p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{item.degree}</h3>
                      <p className="text-gray-600">{item.school}</p>
                    </div>
                    <p className="text-blue-600 font-semibold">{item.period}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Languages</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Communication</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {languages.map((language) => (
                <article key={language.name} className="bg-gray-900 text-white rounded-2xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-2">{language.name}</h3>
                  <p className="text-blue-300">{language.level}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;