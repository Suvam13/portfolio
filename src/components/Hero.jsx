import React from 'react'
import { FaArrowRight } from 'react-icons/fa6'
import { assets } from '../assets/asstes'

const Hero = () => {
  return (
    <div id='Home' className='min-h-screen flex items-center pt-16' style={{backgroundColor: '#F9F9C7'}}>
        <div className='max-w-7xl mx-auto px-6 py-20'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
                <div className='text-center lg:text-left'>
                    <h1 className='text-5xl sm:text-6xl md:text-7xl font-bold mb-10 text-gray-800'>
                        <span>
                            Computer Science
                        </span>
                        <br/>
                        <span style={{color: '#DD7427'}}>
                            and AI Student
                        </span>
                    </h1>
                    <p className='text-xl text-gray-700 mb-6'>
                        I'm a Computer Science & AI undergraduate with a passion for creating intuitive web interfaces and innovative solutions. I focus on UI/UX design and frontend development with real-world applications.
                    </p>
                    <div className='flex flex-col md:flex-row items-center gap-4'>
                        <button className='flex gap-2 items-center px-10 py-4 text-white rounded-full cursor-pointer transition duration-300 font-semibold hover:shadow-lg hover:scale-105'
                            style={{backgroundColor: '#DD7427'}}
                        >
                            View My Work
                            <FaArrowRight/>
                        </button>
                        <button className='flex gap-2 items-center px-10 py-4 text-white rounded-full cursor-pointer transition duration-300 font-semibold border-2 hover:shadow-lg'
                            style={{
                                backgroundColor: '#EFD818',
                                color: '#333',
                                borderColor: '#EFD818'
                            }}
                        >
                            Contact me
                            <FaArrowRight />
                        </button>
                    </div>
                </div>

                {/* Image */}
                <div className='flex justify-center'>
                    <div className='relative w-72 h-72 sm:w-80 sm:h-80 floating rounded-full overflow-hidden shadow-2xl border-8'
                        style={{borderColor: '#EFD818'}}
                    >
                        <img
                            className='w-full h-full object-cover'
                            src={assets.profileImg}
                            alt="Profile"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero