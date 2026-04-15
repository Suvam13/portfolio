import React from 'react'
import { projectData } from '../assets/asstes'

const Work = () => {
  return (
    <div id='Work' className='py-20' style={{ backgroundColor: '#FFFEF5' }}>
      <div className='max-w-7xl mx-auto px-6 py-6'>
        
        {/* Header */}
        <div className='text-center mb-12'>
          <h2 className='text-4xl sm:text-5xl font-bold text-gray-800 mb-6'>
            Featured
            <span style={{ color: '#DD7427' }}> Projects</span>
          </h2>
          <p className='text-lg text-gray-700'>
            Real-world projects spanning UI/UX design, frontend development, and IoT systems
          </p>
        </div>

        {/* Projects Grid */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
          {projectData.map((project, index) => (
            <div
              key={index}
              className='p-6 rounded-lg cursor-pointer transform transition duration-300 hover:-translate-y-2 hover:shadow-xl border-2 flex flex-col justify-between'
              style={{ backgroundColor: '#F9F9C7', borderColor: '#EFD818' }}
            >
              
              {/* Top Content */}
              <div>
                <img
                  src={project.image}
                  alt={project.title}
                  className='w-full h-48 object-cover rounded-md mb-4 border'
                  style={{ borderColor: '#DD7427' }}
                />

                <div className='mb-3'>
                  <p className='text-sm font-semibold' style={{ color: '#DD7427' }}>
                    {project.date}
                  </p>
                </div>

                <h3 className='text-xl font-bold text-gray-800 mb-2'>
                  {project.title}
                </h3>

                <p className='text-gray-700 text-sm mb-4'>
                  {project.description}
                </p>

                <div className='flex flex-wrap gap-2'>
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className='text-xs px-3 py-1 rounded-full font-semibold text-white'
                      style={{ backgroundColor: '#DD7427' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Button (only if link exists) */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-center text-xs px-4 py-2 rounded-md font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: '#DD7427' }}
                >
                  View Website
                </a>
              )}
              
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Work