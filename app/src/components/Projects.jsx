'use client'
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Masjid Expansion Project",
      description: "Expanding our prayer hall to accommodate more worshippers and create better facilities for our community.",
      image: "/project-1.jpg",
      status: "ongoing",
      progress: 65,
      targetAmount: 5000000,
      raisedAmount: 3250000,
      category: "Construction"
    },
    {
      id: 2,
      title: "Quran Learning Center",
      description: "Establishing a modern learning center for Quran memorization and Islamic studies for all age groups.",
      image: "/project-2.jpg",
      status: "completed",
      progress: 100,
      targetAmount: 2500000,
      raisedAmount: 2500000,
      category: "Education"
    },
    {
      id: 3,
      title: "Community Food Bank",
      description: "Providing essential food supplies and support to families in need within our community.",
      image: "/project-3.jpg",
      status: "ongoing",
      progress: 40,
      targetAmount: 1000000,
      raisedAmount: 400000,
      category: "Welfare"
    },
    {
      id: 4,
      title: "Youth Sports Program",
      description: "Organizing sports activities and tournaments to engage youth in positive community activities.",
      image: "/project-4.jpg",
      status: "upcoming",
      progress: 0,
      targetAmount: 750000,
      raisedAmount: 150000,
      category: "Youth"
    },
    {
      id: 5,
      title: "Elderly Care Program",
      description: "Weekly visits and support services for elderly community members who need assistance.",
      image: "/project-5.jpg",
      status: "completed",
      progress: 100,
      targetAmount: 600000,
      raisedAmount: 600000,
      category: "Welfare"
    },
    {
      id: 6,
      title: "Digital Education Hub",
      description: "Creating a technology-enabled learning space with computers and digital resources.",
      image: "/project-6.jpg",
      status: "ongoing",
      progress: 25,
      targetAmount: 3000000,
      raisedAmount: 750000,
      category: "Education"
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.status === activeFilter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'ongoing': return 'from-orange-500 to-amber-500';
      case 'completed': return 'from-emerald-500 to-teal-500';
      case 'upcoming': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'ongoing': return 'Ongoing';
      case 'completed': return 'Completed';
      case 'upcoming': return 'Upcoming';
      default: return status;
    }
  };

  const filters = [
    { key: 'all', label: 'All', count: projects.length },
    { key: 'ongoing', label: 'Ongoing', count: projects.filter(p => p.status === 'ongoing').length },
    { key: 'completed', label: 'Completed', count: projects.filter(p => p.status === 'completed').length },
    { key: 'upcoming', label: 'Upcoming', count: projects.filter(p => p.status === 'upcoming').length }
  ];

  return (
    <section className="py-16 bg-white px-4 sm:px-6 md:px-16 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-50 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
            </svg>
            Active Initiatives
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-800 to-teal-800 bg-clip-text text-transparent mb-4">
            Our Projects
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-6"></div>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Discover the impactful projects we're working on to serve our community and beyond.
          </p>
        </div>

        {/* Project Filters - Mobile Responsive */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-8 px-2">
          {/* Mobile: Horizontal Scroll */}
          <div className="flex sm:hidden overflow-x-auto w-full pb-2 gap-2 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`flex items-center gap-1 px-3 py-2 rounded-full font-semibold text-xs whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                  activeFilter === filter.key
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{filter.label}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  activeFilter === filter.key
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Desktop: Normal Layout */}
          <div className="hidden sm:flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                  activeFilter === filter.key
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{filter.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  activeFilter === filter.key
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl md:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 md:hover:-translate-y-2 overflow-hidden border border-gray-100"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className={`absolute top-3 right-3 bg-gradient-to-r ${getStatusColor(project.status)} text-white px-2 py-1 rounded-full text-xs sm:text-sm font-semibold shadow-lg`}>
                  {getStatusText(project.status)}
                </div>
                <div className="absolute bottom-3 left-3 text-white">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xs sm:text-sm">{project.id}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-bold text-emerald-800 mb-2 sm:mb-3 text-lg sm:text-xl group-hover:text-emerald-700 transition-colors duration-300 leading-tight">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm">
                  {project.description}
                </p>
                
                {/* Progress Bar */}
                {project.status !== 'completed' && project.status !== 'upcoming' && (
                  <div className="mb-3 sm:mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                      <div 
                        className={`h-1.5 sm:h-2 rounded-full bg-gradient-to-r ${getStatusColor(project.status)}`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Rs. {project.raisedAmount.toLocaleString()}</span>
                      <span>Rs. {project.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* Upcoming Project Info */}
                {project.status === 'upcoming' && (
                  <div className="mb-3 sm:mb-4">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Target Amount</span>
                      <span>Rs. {project.targetAmount.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-blue-600 mt-1">
                      Starting soon - {project.raisedAmount.toLocaleString()} raised so far
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between items-center">
                  <Link
                    href={`/projects/${project.id}`}
                    className="group/link text-emerald-600 font-semibold hover:text-emerald-700 transition-colors duration-300 flex items-center gap-1 text-xs sm:text-sm"
                  >
                    View Details
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 group-hover/link:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                  {project.status === 'completed' && (
                    <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded">Completed</span>
                  )}
                  {project.status === 'upcoming' && (
                    <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">Coming Soon</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No projects found</h3>
            <p className="text-gray-500 text-sm">There are no projects in this category at the moment.</p>
          </div>
        )}

        {/* View All Projects Button */}
        <div className="text-center mt-8 sm:mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 sm:px-8 sm:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/30 text-sm sm:text-base"
          >
            View All Projects
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}