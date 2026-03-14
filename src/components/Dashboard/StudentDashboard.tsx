import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { supabase } from '../../lib/supabase';
import {
  Home,
  Search,
  MessageCircle,
  Video,
  BookOpen,
  Calendar,
  Briefcase,
  HelpCircle,
  User,
  LogOut,
  Award,
  Bell,
  Sun,
  Moon,
} from 'lucide-react';
import AlumniSearch from '../Student/AlumniSearch';
import StudentDirectory from '../Student/StudentDirectory';
import Chat from '../Chat/Chat';
import Forum from '../Forum/Forum';
import KnowledgeLibrary from '../Knowledge/KnowledgeLibrary';
import Events from '../Events/Events';
import Opportunities from '../Opportunities/Opportunities';
import MentorshipRequests from '../Mentorship/MentorshipRequests';
import ProfileSetup from '../Profile/ProfileSetup';

export default function StudentDashboard() {
  const { profile, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('home');
  const [showProfile, setShowProfile] = useState(false);

  const navigation = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'students', name: 'Students', icon: User },
    { id: 'search', name: 'Find Mentors', icon: Search },
    { id: 'chat', name: 'Messages', icon: MessageCircle },
    { id: 'mentorship', name: 'My Mentors', icon: Video },
    { id: 'forum', name: 'Q&A Forum', icon: HelpCircle },
    { id: 'library', name: 'Knowledge Library', icon: BookOpen },
    { id: 'events', name: 'Events', icon: Calendar },
    { id: 'opportunities', name: 'Opportunities', icon: Briefcase },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeContent />;
      case 'students':
        return <StudentDirectory />;
      case 'search':
        return <AlumniSearch />;
      case 'chat':
        return <Chat />;
      case 'mentorship':
        return <MentorshipRequests />;
      case 'forum':
        return <Forum />;
      case 'library':
        return <KnowledgeLibrary />;
      case 'events':
        return <Events />;
      case 'opportunities':
        return <Opportunities />;
      default:
        return <HomeContent />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex transition-colors duration-500">
      <aside className="w-64 bg-white/80 dark:bg-slate-900/70 shadow-lg fixed h-full backdrop-blur-md border-r border-slate-200/60 dark:border-slate-800">
        <div className="p-6 border-b border-slate-200/80 dark:border-slate-800">
          <h1 className="text-2xl font-bold text-brand-700 dark:text-brand-200">EduConnect</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Student Portal</p>
        </div>

        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 ${
                  activeTab === item.id
                    ? 'bg-brand-600 text-white shadow-lg'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-white/30 dark:border-slate-700 bg-white/80 dark:bg-slate-950/70">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-semibold shadow-lg">
              {profile?.full_name?.charAt(0) || 'S'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{profile?.full_name}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 truncate">{profile?.email}</p>
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-brand-50 hover:bg-brand-100 dark:bg-slate-800 dark:hover:bg-slate-700 transition text-brand-700 dark:text-slate-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowProfile(true)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/70 hover:bg-brand-50 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition text-sm"
            >
              <User className="w-4 h-4 text-brand-700 dark:text-slate-200" />
              <span className="text-brand-700 dark:text-slate-200">Profile</span>
            </button>
            <button
              onClick={signOut}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition text-sm"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {navigation.find(n => n.id === activeTab)?.name || 'Dashboard'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                {activeTab === 'home' && "Welcome back! Here's your overview"}
                {activeTab === 'search' && 'Find the perfect mentor for your goals'}
                {activeTab === 'chat' && 'Connect with your mentors'}
                {activeTab === 'mentorship' && 'Track your mentorship journey'}
                {activeTab === 'forum' && 'Ask questions and learn from others'}
                {activeTab === 'library' && 'Browse curated knowledge and resources'}
                {activeTab === 'events' && 'Join workshops and webinars'}
                {activeTab === 'opportunities' && 'Discover internships and jobs'}
              </p>
            </div>
            <button className="p-3 rounded-full hover:bg-brand-50 dark:hover:bg-slate-800 transition relative">
              <Bell className="w-6 h-6 text-brand-700 dark:text-slate-200" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          {renderContent()}
        </div>
      </main>

      {showProfile && <ProfileSetup onClose={() => setShowProfile(false)} />}
    </div>
  );
}

function HomeContent() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    activeMentorships: 0,
    upcomingEvents: 0,
    badgesEarned: 0,
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile) {
      loadStats();
      loadRecentActivity();
    }
  }, [profile]);

  const loadStats = async () => {
    if (!profile) return;

    try {
      // Load active mentorship sessions
      const { data: sessions, error: sessionsError } = await supabase
        .from('mentorship_sessions')
        .select('*')
        .or(`student_id.eq.${profile.id},alumni_id.eq.${profile.id}`)
        .gte('scheduled_at', new Date().toISOString())
        .eq('status', 'scheduled');

      // Load upcoming events registered for
      const { data: eventRegistrations, error: eventsError } = await supabase
        .from('event_registrations')
        .select('event_id')
        .eq('user_id', profile.id);

      let upcomingEventsCount = 0;
      if (!eventsError && eventRegistrations) {
        const eventIds = eventRegistrations.map(reg => reg.event_id);
        if (eventIds.length > 0) {
          const { data: events, error: upcomingEventsError } = await supabase
            .from('events')
            .select('*')
            .in('id', eventIds)
            .gte('scheduled_at', new Date().toISOString());

          if (!upcomingEventsError && events) {
            upcomingEventsCount = events.length;
          }
        }
      }

      // Load badges/achievements (for now, we'll use a simple count based on completed sessions)
      const { data: completedSessions, error: badgesError } = await supabase
        .from('mentorship_sessions')
        .select('*')
        .or(`student_id.eq.${profile.id},alumni_id.eq.${profile.id}`)
        .eq('status', 'completed');

      setStats({
        activeMentorships: sessions?.length || 0,
        upcomingEvents: upcomingEventsCount,
        badgesEarned: completedSessions?.length || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const loadRecentActivity = async () => {
    if (!profile) return;

    setLoading(true);
    try {
      const activities: any[] = [];

      // Recent mentorship sessions
      const { data: sessions, error: sessionsError } = await supabase
        .from('mentorship_sessions')
        .select(`
          *,
          alumni:alumni_id (id, full_name),
          student:student_id (id, full_name)
        `)
        .or(`student_id.eq.${profile.id},alumni_id.eq.${profile.id}`)
        .order('created_at', { ascending: false })
        .limit(3);

      if (!sessionsError && sessions) {
        sessions.forEach(session => {
          const isStudent = session.student_id === profile.id;
          const otherPerson = isStudent ? session.alumni : session.student;

          activities.push({
            type: 'mentorship',
            text: isStudent
              ? `Mentorship session with ${otherPerson.full_name} ${session.status === 'scheduled' ? 'scheduled' : 'completed'}`
              : `Mentorship session with ${otherPerson.full_name} ${session.status === 'scheduled' ? 'scheduled' : 'completed'}`,
            time: new Date(session.created_at).toLocaleDateString(),
            timestamp: new Date(session.created_at),
          });
        });
      }

      // Recent forum activity
      const { data: questions, error: questionsError } = await supabase
        .from('forum_questions')
        .select('*')
        .eq('author_id', profile.id)
        .order('created_at', { ascending: false })
        .limit(2);

      if (!questionsError && questions) {
        questions.forEach(question => {
          activities.push({
            type: 'forum',
            text: `Asked: "${question.title}"`,
            time: new Date(question.created_at).toLocaleDateString(),
            timestamp: new Date(question.created_at),
          });
        });
      }

      // Recent event registrations
      const { data: registrations, error: regError } = await supabase
        .from('event_registrations')
        .select(`
          *,
          event:events (title)
        `)
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false })
        .limit(2);

      if (!regError && registrations) {
        registrations.forEach(reg => {
          activities.push({
            type: 'event',
            text: `Registered for "${reg.event?.title || 'an event'}"`,
            time: new Date(reg.created_at).toLocaleDateString(),
            timestamp: new Date(reg.created_at),
          });
        });
      }

      // Sort by timestamp and take the most recent 3
      activities.sort((a, b) => b.timestamp - a.timestamp);
      setRecentActivity(activities.slice(0, 3));
    } catch (error) {
      console.error('Error loading recent activity:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 dark:bg-slate-900/70 p-6 rounded-xl shadow-lg border-l-4 border-brand-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 dark:text-slate-300 text-sm">Active Mentorships</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stats.activeMentorships}</p>
            </div>
            <Video className="w-12 h-12 text-brand-600" />
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-900/70 p-6 rounded-xl shadow-lg border-l-4 border-brand-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 dark:text-slate-300 text-sm">Upcoming Events</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stats.upcomingEvents}</p>
            </div>
            <Calendar className="w-12 h-12 text-brand-400" />
          </div>
        </div>

        <div className="bg-white/80 dark:bg-slate-900/70 p-6 rounded-xl shadow-lg border-l-4 border-brand-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 dark:text-slate-300 text-sm">Badges Earned</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stats.badgesEarned}</p>
            </div>
            <Award className="w-12 h-12 text-brand-300" />
          </div>
        </div>
      </div>

      <div className="bg-white/80 dark:bg-slate-900/70 rounded-xl shadow-lg p-6 border border-white/30 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
            <span className="ml-2 text-slate-600 dark:text-slate-300">Loading activity...</span>
          </div>
        ) : recentActivity.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-center py-8">No recent activity yet. Start exploring!</p>
        ) : (
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-brand-600 mt-2"></div>
                <div className="flex-1">
                  <p className="text-slate-900 dark:text-white">{activity.text}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-brand-600 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-2">AI Career Guidance</h3>
        <p className="text-brand-100 mb-4">
          Based on your skills and interests, we recommend exploring Data Science roles
        </p>
        <button className="bg-white text-brand-600 px-6 py-2 rounded-lg font-semibold hover:bg-brand-50 transition">
          View Recommendations
        </button>
      </div>
    </div>
  );
}
