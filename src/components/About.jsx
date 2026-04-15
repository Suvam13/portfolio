import React from 'react'
import { profileData } from '../assets/asstes'
import { FaCode } from 'react-icons/fa6'
import { assets } from '../assets/asstes'

const About = () => {
  return (
    <div id='About' className='py-20' style={{backgroundColor: '#F9F9C7'}}>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
                <div className='order-1'>
                    <h2 className='text-4xl md:text-5xl font-bold mb-4'>
                        <span style={{color: '#DD7427'}}>About</span>
                        <span> Me</span>
                    </h2>
                    <p className='text-md mb-2 leading-8 text-gray-800'>
                        I'm a Computer Science & AI undergraduate with a passion for creating intuitive and user-friendly web interfaces. With expertise in frontend development and UI/UX design, I focus on clarity, usability, and real-world applications that solve meaningful problems.
                    </p>
                    <p className='text-md mb-2 leading-8 text-gray-800'>
                        My journey combines technical skills with design thinking—from building IoT wearables like fall detection systems to designing data-heavy dashboards in Figma. I believe great digital experiences come from understanding both code and human needs. Let's create something impactful together!
                    </p>
                    <div className='flex flex-col sm:flex-row items-center justify-between gap-6 mb-6'>
                        {
                            profileData.map((data, index) => (
                                <div key={index} className='w-full h-auto sm:w-50 p-6 border-2 rounded hover:shadow-lg cursor-pointer transition duration-300 hover:-translate-y-1' 
                                    style={{
                                        borderColor: '#DD7427',
                                        backgroundColor: '#FFFEF5'
                                    }}
                                >
                                    <div style={{color: '#DD7427'}} className='text-3xl mb-4'>
                                        <data.icon />
                                    </div>
                                    <h1 className='text-xl font-bold mb-4 text-gray-800'>{data.title}</h1>
                                    <p className='text-gray-700 text-sm leading-relaxed break-words line-clamp-4'>{data.technologies.join(', ')}</p>
                                </div>
                            ))
                        }
                    </div>
                    <a href="/src/assets/Suvam_Yadav_Resume.pdf" download className='inline-block'>
                        <button className='px-8 py-4 rounded-full cursor-pointer transition duration-300 text-white font-bold hover:shadow-lg transform hover:scale-105'
                            style={{backgroundColor: '#DD7427'}}
                        >
                            Download Resume
                        </button>
                    </a>
                </div>
                <div className='order-1 lg:order-2 flex justify-center'>
                    <div className='relative w-full max-w-md'>
                        <div className='rounded overflow-hidden border-4' style={{borderColor: '#EFD818'}}>
                            <img className='w-full h-full object-cover' src={assets.profileImg} alt="profile" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About