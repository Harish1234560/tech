import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  Home,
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
  Users,
} from "lucide-react";

import Chat from "../Chat/Chat";
import StudentDirectory from "../Student/StudentDirectory";
import Forum from "../Forum/Forum";
import KnowledgeLibrary from "../Knowledge/KnowledgeLibrary";
import Events from "../Events/Events";
import Opportunities from "../Opportunities/Opportunities";
import MentorshipManagement from "../Mentorship/MentorshipManagement";
import ProfileSetup from "../Profile/ProfileSetup";

export default function AlumniDashboard() {
  const { profile, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("home");
  const [showProfile, setShowProfile] = useState(false);

  const navigation = [
    { id: "home", name: "Home", icon: Home },
    { id: "students", name: "Students", icon: User },
    { id: "mentorship", name: "My Mentees", icon: Users },
    { id: "chat", name: "Messages", icon: MessageCircle },
    { id: "sessions", name: "Sessions", icon: Video },
    { id: "forum", name: "Forum", icon: HelpCircle },
    { id: "library", name: "Knowledge", icon: BookOpen },
    { id: "events", name: "Events", icon: Calendar },
    { id: "opportunities", name: "Jobs", icon: Briefcase },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <AlumniHomeContent />;
      case "students":
        return <StudentDirectory />;
      case "mentorship":
        return <MentorshipManagement />;
      case "chat":
        return <Chat />;
      case "sessions":
        return <MentorshipManagement />;
      case "forum":
        return <Forum />;
      case "library":
        return <KnowledgeLibrary />;
      case "events":
        return <Events />;
      case "opportunities":
        return <Opportunities />;
      default:
        return <AlumniHomeContent />;
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-teal-900 text-white fixed h-full shadow-lg">

        <div className="p-6 border-b border-teal-700">
          <h1 className="text-2xl font-bold text-amber-400">EduConnect</h1>
          <p className="text-sm text-teal-200 mt-1">Alumni Portal</p>
        </div>

        <nav className="p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? "bg-amber-400 text-black font-semibold"
                    : "text-teal-200 hover:bg-teal-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Profile */}
        <div className="absolute bottom-0 w-full p-4 border-t border-teal-700">

          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold">
              {profile?.full_name?.charAt(0) || "A"}
            </div>

            <div>
              <p className="text-sm font-semibold">
                {profile?.full_name}
              </p>
              <p className="text-xs text-teal-200">
                {profile?.email}
              </p>
            </div>
          </div>

          <div className="flex gap-2">

            <button
              onClick={() => setShowProfile(true)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-teal-700 hover:bg-teal-600 rounded-lg text-sm"
            >
              <User className="w-4 h-4" />
              Profile
            </button>

            <button
              onClick={signOut}
              className="px-3 py-2 bg-amber-400 hover:bg-amber-500 text-black rounded-lg"
            >
              <LogOut className="w-4 h-4" />
            </button>

          </div>
        </div>

      </aside>

      {/* Main */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex justify-end mb-6">
            <button className="p-3 rounded-full hover:bg-emerald-200 relative">
              <Bell className="w-6 h-6 text-slate-700"/>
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



function AlumniHomeContent() {

  return (
    <div className="space-y-8">

      {/* HERO */}
      <div className="bg-gradient-to-r from-teal-800 to-teal-500 text-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold mb-2">
          Welcome Back Alumni 👋
        </h2>

        <p className="text-teal-100 mb-6">
          Empower students, share knowledge, and build the future.
        </p>

        <div className="flex gap-4">

          <button className="px-5 py-2 bg-amber-400 text-black rounded-lg hover:bg-amber-500 transition">
            Host Event
          </button>

          <button className="px-5 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition">
            Post Job
          </button>

        </div>

      </div>


      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <StatCard title="Active Mentees" value="8" icon={<Users />} />

        <StatCard title="Mentorship Hours" value="24" icon={<Video />} />

        <StatCard title="Reputation Score" value="4.8" icon={<Award />} />

        <StatCard title="Requests" value="3" icon={<Bell />} />

      </div>


      {/* REQUESTS */}

      <div className="bg-white p-6 rounded-xl shadow-sm">

        <h3 className="text-xl font-bold text-slate-800 mb-4">
          Pending Mentorship Requests
        </h3>

        <div className="space-y-4">

          {[
            { name: "Alex Chen", topic: "Software Engineering" },
            { name: "Maria Garcia", topic: "Startup Advice" },
            { name: "James Wilson", topic: "Data Science" },
          ].map((req, i) => (

            <div
              key={i}
              className="flex justify-between items-center bg-emerald-100 p-4 rounded-lg"
            >

              <div>
                <p className="font-semibold">{req.name}</p>
                <p className="text-sm text-slate-600">{req.topic}</p>
              </div>

              <div className="flex gap-2">

                <button className="px-4 py-2 bg-amber-400 text-black rounded-lg hover:bg-amber-500">
                  Accept
                </button>

                <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">
                  Decline
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}



function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white border border-emerald-100 p-6 rounded-xl shadow-sm hover:shadow-lg transition duration-300">

      <p className="text-slate-500 text-sm">
        {title}
      </p>

      <p className="text-3xl font-bold text-slate-800 mt-1">
        {value}
      </p>

      <div className="text-teal-600 mt-3 w-8 h-8">
        {icon}
      </div>

    </div>
  );
}