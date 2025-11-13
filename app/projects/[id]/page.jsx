'use client'
import { useParams } from 'next/navigation'
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Mock data - replace with your actual data source
const projectsData = [
  {
    id: 1,
    title: "Masjid Expansion Project",
    description: "Expanding our prayer hall to accommodate more worshippers and create better facilities for our community.",
    fullDescription: "The Masjid Expansion Project is a crucial initiative to address the growing needs of our community. With increasing attendance for daily prayers and Jummah congregations, our current facility has become insufficient. This project will expand the prayer hall by 40%, add new wudu (ablution) facilities, create dedicated spaces for women and children, and improve accessibility for elderly and disabled community members. The expansion will also include modern ventilation systems and enhanced audio systems for better spiritual experience.",
    image: "/project-1.jpg",
    status: "ongoing",
    progress: 65,
    targetAmount: 5000000,
    raisedAmount: 3250000,
    category: "Construction",
    startDate: "2024-01-15",
    expectedCompletion: "2024-08-30",
    updates: [
      {
        date: "2024-03-15",
        title: "Foundation Work Completed",
        description: "The foundation and structural work has been successfully completed. The concrete pouring for the new extension is finished."
      },
      {
        date: "2024-02-28",
        title: "Architectural Plans Approved",
        description: "All architectural plans have been approved by the local authorities. Construction permits obtained."
      },
      {
        date: "2024-01-20",
        title: "Project Launch",
        description: "The expansion project officially launched with community support and blessings."
      }
    ],
    gallery: [
      "/project-1-gallery1.jpg",
      "/project-1-gallery2.jpg",
      "/project-1-gallery3.jpg"
    ],
    donors: 234,
    volunteers: 45
  },
  {
    id: 2,
    title: "Quran Learning Center",
    description: "Establishing a modern learning center for Quran memorization and Islamic studies for all age groups.",
    fullDescription: "The Quran Learning Center aims to provide comprehensive Islamic education for all age groups in a modern, conducive environment. The center will feature state-of-the-art classrooms, digital learning tools, a dedicated library with Islamic literature, and comfortable study areas. We will offer Quran memorization (Hifz) programs, Tajweed classes, Islamic studies courses, and youth programs. The center will be staffed by qualified teachers and scholars to ensure authentic knowledge transmission while adapting to modern educational methodologies.",
    image: "/project-2.jpg",
    status: "completed",
    progress: 100,
    targetAmount: 2500000,
    raisedAmount: 2500000,
    category: "Education",
    startDate: "2023-09-01",
    completionDate: "2024-01-10",
    impact: "150+ students enrolled, 5 qualified teachers, daily classes running successfully",
    gallery: [
      "/project-2-gallery1.jpg",
      "/project-2-gallery2.jpg"
    ],
    donors: 189,
    volunteers: 28
  },
  {
    id: 3,
    title: "Community Food Bank",
    description: "Providing essential food supplies and support to families in need within our community.",
    fullDescription: "The Community Food Bank initiative addresses food insecurity among vulnerable families in our community. We operate a systematic distribution program that provides monthly food packages containing essential items like rice, flour, cooking oil, dates, and other nutritious food items. The program also includes special distributions during Ramadan and Eid festivals. Our volunteers conduct regular assessments to identify families in need and ensure transparent, dignified distribution processes.",
    image: "/project-3.jpg",
    status: "ongoing",
    progress: 40,
    targetAmount: 1000000,
    raisedAmount: 400000,
    category: "Welfare",
    startDate: "2024-02-01",
    expectedCompletion: "2024-12-31",
    updates: [
      {
        date: "2024-04-01",
        title: "Ramadan Distribution Completed",
        description: "Successfully distributed food packages to 250 families during Ramadan."
      },
      {
        date: "2024-03-15",
        title: "New Storage Facility",
        description: "Acquired and set up proper storage facility for food items."
      }
    ],
    beneficiaries: 125,
    donors: 156,
    volunteers: 32
  }
];

export default function ProjectDetails() {
  const params = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    // Simulate API call
    const projectId = parseInt(params.id);
    const foundProject = projectsData.find(p => p.id === projectId);
    
    setTimeout(() => {
      setProject(foundProject);
      setLoading(false);
    }, 500);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-4"></div>
            <div className="h-64 bg-gray-300 rounded mb-6"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Project Not Found</h2>
          <p className="text-gray-600 mb-8">The project you're looking for doesn't exist or has been moved.</p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ongoing': return 'bg-gradient-to-r from-orange-500 to-amber-500';
      case 'completed': return 'bg-gradient-to-r from-emerald-500 to-teal-500';
      case 'upcoming': return 'bg-gradient-to-r from-blue-500 to-cyan-500';
      default: return 'bg-gradient-to-r from-gray-500 to-slate-500';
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-emerald-600 transition-colors">Projects</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">{project.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Project Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="relative h-64 md:h-80">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className={`inline-flex ${getStatusColor(project.status)} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg mb-4`}>
                {getStatusText(project.status)}
              </div>
              <h1 className="text-2xl md:text-4xl font-bold mb-2">{project.title}</h1>
              <p className="text-lg opacity-90">{project.description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border mb-6">
              <div className="border-b">
                <nav className="flex overflow-x-auto">
                  {['overview', 'updates', 'gallery', 'donate'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-shrink-0 px-6 py-4 font-semibold text-sm border-b-2 transition-colors ${
                        activeTab === tab
                          ? 'border-emerald-500 text-emerald-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Overview</h3>
                      <p className="text-gray-700 leading-relaxed">{project.fullDescription}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Project Details</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Category:</span>
                            <span className="font-medium text-gray-400">{project.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Start Date:</span>
                            <span className="font-medium text-gray-400">{formatDate(project.startDate)}</span>
                          </div>
                          {project.expectedCompletion && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Expected Completion:</span>
                              <span className="font-medium text-gray-400">{formatDate(project.expectedCompletion)}</span>
                            </div>
                          )}
                          {project.completionDate && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Completion Date:</span>
                              <span className="font-medium text-gray-400">{formatDate(project.completionDate)}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Community Impact</h4>
                        <div className="space-y-2 text-sm">
                          {project.beneficiaries && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Beneficiaries:</span>
                              <span className="font-medium text-gray-400">{project.beneficiaries} families</span>
                            </div>
                          )}
                          {project.donors && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Donors:</span>
                              <span className="font-medium text-gray-400">{project.donors}</span>
                            </div>
                          )}
                          {project.volunteers && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Volunteers:</span>
                              <span className="font-medium text-gray-400">{project.volunteers}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {project.impact && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                        <h4 className="font-semibold text-emerald-900 mb-2">Impact Achieved</h4>
                        <p className="text-emerald-800 text-sm">{project.impact}</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'updates' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Updates</h3>
                    {project.updates && project.updates.length > 0 ? (
                      <div className="space-y-4">
                        {project.updates.map((update, index) => (
                          <div key={index} className="border-l-4 border-emerald-500 pl-4 py-2">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
                                {formatDate(update.date)}
                              </span>
                            </div>
                            <h4 className="font-semibold text-gray-900 mb-1">{update.title}</h4>
                            <p className="text-gray-700 text-sm">{update.description}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>No updates available for this project yet.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'gallery' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Gallery</h3>
                    {project.gallery && project.gallery.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {project.gallery.map((image, index) => (
                          <div
                            key={index}
                            className="aspect-square relative rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => setSelectedImage(image)}
                          >
                            <Image
                              src={image}
                              alt={`${project.title} - Image ${index + 1}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>No gallery images available for this project yet.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'donate' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Support This Project</h3>
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
                      <h4 className="text-xl font-bold mb-2">Make a Difference</h4>
                      <p className="mb-4 opacity-90">Your contribution will help us complete this important project and serve our community better.</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                        {[1000, 2500, 5000, 10000].map((amount) => (
                          <button
                            key={amount}
                            className="bg-white/20 hover:bg-white/30 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                          >
                            Rs. {amount}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Custom Amount</label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600">Rs.</span>
                            <input
                              type="number"
                              placeholder="Enter amount"
                              className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
                            />
                          </div>
                        </div>
                        
                        <button className="w-full bg-white text-emerald-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                          Donate Now
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Funding Progress</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Raised</span>
                    <span>Rs. {project.raisedAmount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${getStatusColor(project.status)}`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>Target</span>
                    <span>Rs. {project.targetAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">{project.progress}%</div>
                  <div className="text-sm text-gray-600">Funded</div>
                </div>

                <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  Support This Project
                </button>
              </div>
            </div>

            {/* Quick Info Card */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Project Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs  font-medium ${getStatusColor(project.status)} text-white`}>
                    {getStatusText(project.status)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category</span>
                  <span className="font-medium text-gray-400">{project.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Date</span>
                  <span className="font-medium text-gray-400">{formatDate(project.startDate)}</span>
                </div>
                {project.expectedCompletion && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expected Completion</span>
                    <span className="font-medium text-gray-400">{formatDate(project.expectedCompletion)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Share Card */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Share This Project</h3>
              <div className="flex space-x-3">
                {['Facebook', 'Twitter', 'WhatsApp', 'Email'].map((platform) => (
                  <button
                    key={platform}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <Image
              src={selectedImage}
              alt="Project gallery image"
              width={800}
              height={600}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}