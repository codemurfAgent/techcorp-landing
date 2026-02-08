import React from 'react';

const About = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          About TechCorp
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-gray-700 text-lg leading-relaxed">
            <p className="mb-6">
              At TechCorp, we're passionate about helping businesses thrive in the digital age. With over a decade of experience in technology solutions, we've helped hundreds of companies transform their operations and achieve unprecedented growth.
            </p>
            <p className="mb-6">
              Our team of experts combines cutting-edge technology with deep industry knowledge to deliver solutions that drive real results. From startups to Fortune 500 companies, we partner with organizations of all sizes to unlock their full potential.
            </p>
            <p>
              We believe in transparency, innovation, and building lasting relationships with our clients. When you work with TechCorp, you're not just getting a service provider – you're gaining a strategic partner committed to your success.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">10+</div>
                <div className="text-blue-100">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">98%</div>
                <div className="text-blue-100">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">50+</div>
                <div className="text-blue-100">Expert Team</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
