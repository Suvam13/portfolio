import React from 'react'
import { FaArrowRight } from 'react-icons/fa6'

const Contact = () => {
  return (
    <div id='Contact' className='py-20' style={{backgroundColor: '#FFFEF5'}}>
        <div className='max-w-7xl mx-auto px-6'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl lg:text-5xl font-bold mb-6 text-gray-800'>Get In
                    <span style={{color: '#DD7427'}}>
                        {' '}Touch
                    </span>
                </h1>
                <p className='mb-2 text-gray-700'>Have a project in mind? Let's discuss how I can help bring your ideas to life.</p>
            </div>

            <div className='max-w-3xl mx-auto'>
                <form className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div>
                            <input className='px-4 py-3 w-full border-2 rounded outline-none transition focus:shadow-lg' 
                                style={{borderColor: '#EFD818'}}
                                placeholder='Enter Name' type="text" />
                        </div>
                        <div>
                            <input className='px-4 py-3 w-full border-2 rounded outline-none transition focus:shadow-lg' 
                                style={{borderColor: '#EFD818'}}
                                placeholder='Enter Email' type="email" />
                        </div>
                    </div>

                    <div>
                        <input className='px-4 py-3 w-full border-2 rounded outline-none transition focus:shadow-lg' 
                            style={{borderColor: '#EFD818'}}
                            placeholder='Enter Subject' type="text" />
                    </div>
                    <div>
                        <textarea className='px-4 py-3 w-full h-40 border-2 rounded outline-none transition focus:shadow-lg' 
                            style={{borderColor: '#EFD818'}}
                            placeholder='Enter Message' rows="5"></textarea>
                    </div>
                    <div className='flex items-center justify-center'>
                        <button className='flex items-center gap-2 px-8 py-4 text-white text-center cursor-pointer transition duration-300 rounded-full font-semibold hover:shadow-lg hover:scale-105'
                            style={{backgroundColor: '#DD7427'}}
                        >
                            Send Message
                            <FaArrowRight className='text-sm'/>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Contact