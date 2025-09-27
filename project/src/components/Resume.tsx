import React, { RefObject } from 'react';
 import { Download, Calendar, Trophy, GraduationCap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { skills, experience, education, certificates } from '../data/portfolioData';
import kalyaniPdf from '../assets/kalyaniresume.pdf';

const Resume = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation() as { ref: RefObject<HTMLDivElement>, isVisible: boolean };
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollAnimation() as { ref: RefObject<HTMLDivElement>, isVisible: boolean };
  const { ref: timelineRef, isVisible: timelineVisible } = useScrollAnimation() as { ref: RefObject<HTMLDivElement>, isVisible: boolean };

  return (
    <section id="resume" className="py-20 bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Resume</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8 px-4">
            Download my resume or explore my experience and skills below.
          </p>
          <a href={kalyaniPdf} download className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full font-semibold text-sm hover:shadow-xl hover:scale-105 transform transition-all duration-300 flex items-center gap-2 mx-auto hover:shadow-blue-500/25 w-fit">
            <Download size={16} className="group-hover:animate-bounce" />
            Download Resume
          </a>
        </div>

        <div className="space-y-16">
          {/* Skills with Animated Bars */}
          <div
            ref={skillsRef}
            className={`transition-all duration-1000 ${
              skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 flex items-center gap-3">
              <Trophy className="text-yellow-500" size={24} />
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="bg-gray-200 rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-500"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl sm:text-2xl">{skill.icon}</span>
                    <span className="font-semibold text-gray-900 text-sm sm:text-base">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience Timeline */}
          <div
            ref={timelineRef}
            className={`transition-all duration-1000 ${
              timelineVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 flex items-center gap-3">
              <Calendar className="text-blue-500" size={24} />
              Work Experience
            </h3>
            <div className="relative space-y-6 sm:space-y-8">
              <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600" />

              {experience.map((exp, index) => (
                <div
                  key={index}
                  className={`relative pl-8 sm:pl-12 ${
                    timelineVisible ? 'animate-slideInLeft' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="absolute left-0 sm:left-2 top-4 sm:top-6 w-3 sm:w-4 h-3 sm:h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-2 sm:border-4 border-gray-200 shadow-lg" />
                  <div className="bg-gray-200 rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105">
                    <div className="flex items-center gap-2 text-blue-600 font-semibold text-xs sm:text-sm mb-2">
                      <Calendar size={16} />
                      {exp.duration}
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{exp.position}</h4>
                    <h5 className="text-base sm:text-lg font-semibold text-gray-600 mb-3">{exp.company}</h5>
                    <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 sm:px-3 py-1 bg-gradient-to-r from-blue-200 to-purple-200 text-blue-800 rounded-full text-xs sm:text-sm font-medium hover:scale-105 transition-transform duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates Timeline */}
          <div
            className={`transition-all duration-1000 ${
              timelineVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 flex items-center gap-3">
              <Trophy className="text-green-500" size={24} />
              Certificates
            </h3>
            <div className="relative space-y-6 sm:space-y-8">
              <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 to-teal-600" />

              {certificates.map((cert, index) => (
                <div
                  key={index}
                  className={`relative pl-8 sm:pl-12 ${
                    timelineVisible ? 'animate-slideInRight' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="absolute left-0 sm:left-2 top-4 sm:top-6 w-3 sm:w-4 h-3 sm:h-4 bg-gradient-to-r from-green-500 to-teal-600 rounded-full border-2 sm:border-4 border-gray-200 shadow-lg" />
                  <div className="bg-gray-200 rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105">
                    <div className="flex items-center gap-2 text-green-600 font-semibold text-xs sm:text-sm mb-2">
                      <Calendar size={16} />
                      {cert.duration}
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{cert.degree}</h4>
                    <h5 className="text-base sm:text-lg font-semibold text-gray-600 mb-3">{cert.school}</h5>
                    <div className="flex flex-wrap gap-2">
                      {cert.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-3 py-1 bg-gradient-to-r from-green-200 to-teal-200 text-green-800 rounded-full text-sm font-medium"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div
            className={`transition-all duration-1000 ${
              timelineVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 flex items-center gap-3">
              <GraduationCap className="text-purple-500" size={24} />
              Education
            </h3>
            <div className="relative space-y-6 sm:space-y-8">
              <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-pink-600" />

              {education.map((edu, index) => (
                <div
                  key={index}
                  className={`relative pl-8 sm:pl-12 ${
                    timelineVisible ? 'animate-slideInRight' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="absolute left-0 sm:left-2 top-4 sm:top-6 w-3 sm:w-4 h-3 sm:h-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full border-2 sm:border-4 border-gray-200 shadow-lg" />
                  <div className="bg-gray-200 rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105">
                    <div className="flex items-center gap-2 text-purple-600 font-semibold text-xs sm:text-sm mb-2">
                      <Calendar size={16} />
                      {edu.duration}
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{edu.degree}</h4>
                    <h5 className="text-base sm:text-lg font-semibold text-gray-600 mb-3">{edu.school}</h5>
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-3 py-1 bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 rounded-full text-sm font-medium"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;