import React from 'react'
import { skillsData } from '../assets/asstes'

const Skills = () => {
  return (
    <div id='Skills' className='py-20' style={{backgroundColor: '#FFFEF5'}}>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='text-center mb-16'>
                <h2 className='text-4xl sm:text-5xl font-bold mb-6 text-gray-800'>
                    <span style={{color: '#DD7427'}}>Technical</span> Skills
                </h2>
                <p className='text-lg mb-6 max-w-3xl mx-auto text-gray-700'>
                   Combining frontend development, UI/UX design, and IoT expertise to create intuitive digital experiences. Mastering modern web technologies with a focus on user-centered design and accessibility.
                </p>
                <div className='grid grid-cols-1 md:grid-cols-5 gap-6'>
                    {
                        skillsData.map((skill, index) => (
                            <div key={index} 
                                className='p-6 rounded-xl text-center cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-2'
                                style={{
                                    backgroundColor: '#F9F9C7',
                                    borderColor: '#EFD818'
                                }}
                            >
                                <div className='w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4' style={{backgroundColor: '#EFD818'}}>
                                    <skill.icon className='w-8 h-8' style={{color: '#DD7427'}}/>
                                </div>
                                <h3 className='text-xl mb-2 font-bold text-gray-800'>{skill.title}</h3>
                                <p className='text-gray-700'>{skill.technologies.join(', ')}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Skills