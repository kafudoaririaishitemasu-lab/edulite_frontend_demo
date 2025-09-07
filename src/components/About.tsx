import React from 'react';
import { Award, Users, BookOpen, Target, Trophy, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '15,000+', label: 'Students Trained', color: 'text-blue-600' },
    { icon: Award, value: '95%', label: 'Success Rate', color: 'text-green-600' },
    { icon: BookOpen, value: '50+', label: 'Expert Faculty', color: 'text-amber-600' },
    { icon: Trophy, value: '25+', label: 'Years Experience', color: 'text-purple-600' }
  ];

  const achievements = [
    'Top-ranked coaching institute in the region',
    'Highest number of selections in competitive exams',
    'State-of-the-art infrastructure and facilities',
    'Personalized attention with small batch sizes',
    'Regular parent-teacher meetings and progress reports',
    'Comprehensive study material and test series'
  ];

  const faculty = [
    {
      name: 'Dr. Rajesh Kumar',
      designation: 'Head of Physics',
      experience: '15+ Years',
      qualification: 'Ph.D. IIT Delhi',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Prof. Priya Sharma',
      designation: 'Chemistry Expert',
      experience: '12+ Years',
      qualification: 'M.Sc. Gold Medalist',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Mr. Anil Gupta',
      designation: 'Mathematics Head',
      experience: '18+ Years',
      qualification: 'M.Tech IIT Bombay',
      image: 'https://images.pexels.com/photos/8197543/pexels-photo-8197543.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Sunita Verma',
      designation: 'Biology Specialist',
      experience: '14+ Years',
      qualification: 'Ph.D. AIIMS',
      image: 'https://images.pexels.com/photos/3769013/pexels-photo-3769013.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-amber-100 px-4 py-2 rounded-full mb-4">
            <Target className="h-4 w-4 text-amber-600 mr-2" />
            <span className="text-sm font-medium text-amber-700">About Us</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-amber-600">EduElite Academy</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            With over 25 years of excellence in education, we have been shaping careers and transforming lives 
            through our innovative teaching methodologies and unwavering commitment to student success.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-gray-100 p-3 rounded-full">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Commitment to Excellence</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At EduElite Academy, we believe that every student has the potential to achieve greatness. 
              Our mission is to provide world-class education and mentorship that empowers students to 
              excel in competitive examinations and build successful careers.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We combine traditional teaching values with modern educational techniques, creating an 
              environment where students can thrive academically while developing critical thinking 
              and problem-solving skills essential for their future success.
            </p>

            <div className="grid gap-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/5427829/pexels-photo-5427829.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Modern classroom with students"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg max-w-xs">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">98.5%</div>
                <div className="text-sm text-gray-600">Parent Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Section */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Meet Our <span className="text-amber-600">Expert Faculty</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {faculty.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="relative mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-amber-500 text-white p-1 rounded-full">
                    <Award className="h-4 w-4" />
                  </div>
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-amber-600 font-medium text-sm mb-1">{member.designation}</p>
                <p className="text-gray-600 text-sm mb-1">{member.qualification}</p>
                <p className="text-gray-500 text-xs">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;