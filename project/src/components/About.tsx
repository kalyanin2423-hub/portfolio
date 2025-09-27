import React, { RefObject } from 'react';
import { MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollAnimation() as { ref: RefObject<HTMLDivElement>, isVisible: boolean };

  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Me */}
        <div
          ref={aboutRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 animate-fadeInUp">About Me</h2>
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>{personalInfo.title}</h3>
              <div className="flex items-center justify-center text-gray-600 mb-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                <MapPin size={16} className="mr-2 text-blue-500" />
                {personalInfo.location}
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 max-w-4xl mx-auto text-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                Hello! I am fascinated by the world of technology and how it shapes our daily lives. As a passionate full-stack developer, I excel in creating dynamic and responsive web applications. My expertise spans across frontend technologies like HTML, CSS, JavaScript, and frameworks such as React, as well as backend development with Node.js, Python, PHP, and databases including MySQL. I am committed to writing clean, efficient, and scalable code that delivers exceptional user experiences.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-gray-600 max-w-4xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
                <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 border-l-4 border-blue-500">
                  <h4 className="font-semibold text-gray-900 mb-4 text-center">Personal Info</h4>
                  <p className="mb-3"><strong>Name:</strong> Kalyani</p>
                  <p className="mb-3"><strong>Date of Birth:</strong> 24/02/2003</p>
                  <p className="mb-3"><strong>Address:</strong> Kalakad</p>
                  <p className="mb-0"><strong>Languages:</strong> Tamil, English</p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 border-l-4 border-purple-500">
                  <h4 className="font-semibold text-gray-900 mb-4 text-center">Professional</h4>
                  <p className="mb-3"><strong>Freelance:</strong> Available</p>
                  <p className="mb-3"><strong>Projects Completed:</strong> 6+</p>
                  <p className="mb-3"><strong>Email:</strong> kalyani24offi@gmail.com</p>
                  <p className="mb-0"><strong>Phone:</strong> 9025367044</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
