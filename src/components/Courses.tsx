import { Clock, Users, Star, BookOpen, Target } from 'lucide-react';

const Courses = () => {
  const scrollToInquiry = () => {
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const courses = [
    {
      title: 'JEE Main & Advanced',
      description: 'Comprehensive program for engineering entrance preparation with expert faculty and proven methodology.',
      duration: '2 Years',
      students: '3500+',
      rating: '4.9',
      image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=600',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      price: '₹1,20,000',
      features: ['Live Classes', 'Test Series', 'Doubt Clearing', 'Study Material']
    },
    {
      title: 'NEET UG',
      description: 'Medical entrance preparation program designed to help you crack NEET with top ranks.',
      duration: '2 Years',
      students: '2800+',
      rating: '4.8',
      image: 'https://images.pexels.com/photos/4167542/pexels-photo-4167542.jpeg?auto=compress&cs=tinysrgb&w=600',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      price: '₹1,10,000',
      features: ['Medical Faculty', 'Mock Tests', 'Clinical Exposure', 'All India Ranking']
    },
    {
      title: 'CAT & MBA',
      description: 'Strategic preparation for management entrance exams with focus on quantitative and verbal skills.',
      duration: '1 Year',
      students: '1500+',
      rating: '4.7',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
      subjects: ['Quant', 'Verbal', 'Logical Reasoning'],
      price: '₹80,000',
      features: ['Industry Experts', 'Case Studies', 'GD/PI Prep', 'Placement Support']
    },
    {
      title: 'Foundation (8th-10th)',
      description: 'Strong foundation building program for early starters to excel in competitive exams.',
      duration: '3 Years',
      students: '4200+',
      rating: '4.9',
      image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=600',
      subjects: ['Math', 'Science', 'Mental Ability'],
      price: '₹60,000',
      features: ['Age-appropriate', 'Fun Learning', 'Regular Assessment', 'Parent Updates']
    },
    {
      title: 'NDA & Defence',
      description: 'Specialized training for defence services entrance with physical and mental preparation.',
      duration: '1.5 Years',
      students: '1200+',
      rating: '4.8',
      image: 'https://images.pexels.com/photos/8948438/pexels-photo-8948438.jpeg?auto=compress&cs=tinysrgb&w=600',
      subjects: ['Math', 'General Knowledge', 'English'],
      price: '₹90,000',
      features: ['Ex-Officers Faculty', 'Physical Training', 'Personality Dev', 'Interview Prep']
    },
    {
      title: 'UPSC Civil Services',
      description: 'Comprehensive preparation for civil services examination with current affairs focus.',
      duration: '2 Years',
      students: '900+',
      rating: '4.9',
      image: 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=600',
      subjects: ['General Studies', 'Optional', 'Essay'],
      price: '₹1,50,000',
      features: ['IAS Faculty', 'Answer Writing', 'Current Affairs', 'Personality Test']
    }
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-amber-100 px-4 py-2 rounded-full mb-4">
            <BookOpen className="h-4 w-4 text-amber-600 mr-2" />
            <span className="text-sm font-medium text-amber-700">Our Programs</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-amber-600">Success Path</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of courses designed to help you achieve your academic and career goals 
            with expert guidance and proven methodologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-amber-500 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{course.rating}</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {course.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{course.description}</p>
                
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {course.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="bg-amber-50 text-amber-700 px-2 py-1 rounded-lg text-xs font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {course.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-600">
                        <Target className="h-3 w-3 text-green-500 mr-1" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-105"
                onClick={scrollToInquiry}>
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;