import { GraduationCap, Users, BookOpen, Video, TrendingUp, Award, MessageCircle, Calendar, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LandingPageProps {
  onLogin: () => void;
  onSignup: () => void;
}

export default function LandingPage({ onLogin, onSignup }: LandingPageProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-500">
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50 dark:bg-slate-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-brand-500 to-indigo-600 bg-clip-text text-transparent">
                EduConnect
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-white/70 text-gray-700 hover:bg-white transition dark:bg-slate-800 dark:text-gray-200 dark:hover:bg-slate-700"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={onLogin}
                className="px-6 py-2 text-gray-700 hover:text-brand-600 font-semibold transition dark:text-gray-200 dark:hover:text-brand-200"
              >
                Sign In
              </button>
              <button
                onClick={onSignup}
                className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition font-semibold shadow-md hover:shadow-lg"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">
            AI-Powered Alumni-Student
            <br />
            <span className="bg-gradient-to-r from-brand-500 to-indigo-500 bg-clip-text text-transparent">
              Mentorship Network
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-8">
            Connect with alumni mentors, access career guidance, join workshops, and build your professional network.
            Powered by AI to maximize your learning and career growth.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={onSignup}
              className="px-8 py-4 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Join as Student
            </button>
            <button
              onClick={onSignup}
              className="px-8 py-4 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Join as Alumni
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Video, title: 'Video Mentorship', desc: 'Connect with mentors through live video sessions', color: 'blue' },
            { icon: MessageCircle, title: 'Real-time Chat', desc: 'Instant messaging with your mentors and peers', color: 'green' },
            { icon: BookOpen, title: 'Knowledge Library', desc: 'Access curated resources and career guides', color: 'purple' },
            { icon: Calendar, title: 'Workshops & Events', desc: 'Join exclusive alumni-led workshops', color: 'orange' },
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 text-${feature.color}-600`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Powered by AI</h3>
            <p className="text-xl text-gray-600">
              Intelligent features that enhance your mentorship experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">AI Career Guidance</h4>
              <p className="text-gray-700">
                Get personalized career recommendations based on your skills, interests, and goals.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">AI Mentor Matching</h4>
              <p className="text-gray-700">
                Smart matching algorithms connect you with the most relevant mentors for your career path.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">AI Meeting Summaries</h4>
              <p className="text-gray-700">
                Automatic session summaries capture key insights and action items from mentorship calls.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Complete Ecosystem</h3>
            <p className="text-xl text-gray-600">Everything you need for successful mentorship</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Alumni Search', desc: 'Find mentors by skills, company, industry, and location' },
              { title: 'Q&A Forum', desc: 'Ask questions and get answers from experienced alumni' },
              { title: 'Knowledge Library', desc: 'Access career guides, resources, and learning materials' },
              { title: 'Events & Workshops', desc: 'Join live workshops and webinars hosted by alumni' },
              { title: 'Job Portal', desc: 'Discover internships and job opportunities' },
              { title: 'Rating System', desc: 'Rate mentors and build reputation scores' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students and alumni building meaningful mentorship connections
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={onSignup}
              className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-semibold text-lg shadow-lg"
            >
              Create Account
            </button>
            <button
              onClick={onLogin}
              className="px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition font-semibold text-lg shadow-lg"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-8 h-8" />
                <span className="text-xl font-bold">EduConnect</span>
              </div>
              <p className="text-gray-400">
                Building bridges between students and alumni for lifelong learning and career growth.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Find Mentors</li>
                <li>Knowledge Library</li>
                <li>Events</li>
                <li>Opportunities</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Q&A Forum</li>
                <li>Chat</li>
                <li>Workshops</li>
                <li>Success Stories</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EduConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
