import { useState, useEffect } from 'react';
import { Search, GraduationCap, MapPin, Award, MessageCircle, Video } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export default function StudentDirectory() {
  const { profile } = useAuth();
  const [students, setStudents] = useState<any[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [searchTerm, departmentFilter, yearFilter, students]);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('student_profiles')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            email,
            avatar_url,
            bio,
            location,
            linkedin_url
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setStudents(data || []);
      setFilteredStudents(data || []);
    } catch (error) {
      console.error('Error loading students:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    let filtered = [...students];

    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.profiles?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.department?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (departmentFilter) {
      filtered = filtered.filter(student => student.department === departmentFilter);
    }

    if (yearFilter) {
      filtered = filtered.filter(student => student.year_of_study?.toString() === yearFilter);
    }

    setFilteredStudents(filtered);
  };

  const startChat = async (studentId: string) => {
    if (!profile) return;

    try {
      const { data: existingConv, error: convError } = await supabase
        .from('chat_conversations')
        .select('id')
        .or(`and(participant_1.eq.${profile.id},participant_2.eq.${studentId}),and(participant_1.eq.${studentId},participant_2.eq.${profile.id})`)
        .maybeSingle();

      if (convError && convError.code !== 'PGRST116') throw convError;

      if (existingConv) {
        window.location.href = '/chat';
        return;
      }

      const { error: newConvError } = await supabase
        .from('chat_conversations')
        .insert({
          participant_1: profile.id,
          participant_2: studentId,
        });

      if (newConvError) throw newConvError;

      window.location.href = '/chat';
    } catch (error) {
      console.error('Error starting chat:', error);
    }
  };

  const requestMentorship = async (studentId: string) => {
    if (!profile) return;

    try {
      const { error } = await supabase
        .from('mentorship_requests')
        .insert({
          student_id: profile.id,
          alumni_id: studentId,
          message: 'I would like to request mentorship from you.',
          topic: 'General mentorship',
        });

      if (error) throw error;

      alert('Mentorship request sent successfully!');
    } catch (error) {
      console.error('Error requesting mentorship:', error);
      alert('Failed to send mentorship request. You may have already sent a request.');
    }
  };

  const departments = [...new Set(students.map(s => s.department).filter(Boolean))];
  const years = [...new Set(students.map(s => s.year_of_study).filter(Boolean))].sort();

  return (
    <div className="space-y-6">

      <div className="bg-white rounded-xl shadow-md p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Student Directory
            </h3>
            <p className="text-gray-600">
              Connect with students across the platform
            </p>
          </div>
        </div>

        {/* FILTERS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400"/>
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e)=>setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <select
              value={departmentFilter}
              onChange={(e)=>setDepartmentFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Departments</option>

              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}

            </select>
          </div>

          <div>
            <select
              value={yearFilter}
              onChange={(e)=>setYearFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Years</option>

              {years.map(year => (
                <option key={year} value={year.toString()}>
                  Year {year}
                </option>
              ))}

            </select>
          </div>

          <div>
            <button
              onClick={loadStudents}
              className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Refresh
            </button>
          </div>

        </div>

        {/* LOADING */}
        {loading ? (

          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">
              Loading students...
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredStudents.map((student) => (

              <div
                key={student.id}
                className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg transition"
              >

                {/* PROFILE */}
                <div className="flex items-start gap-4">

                  <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-lg">
                    {student.profiles?.full_name?.charAt(0) || 'S'}
                  </div>

                  <div className="flex-1">

                    <h4 className="font-semibold text-gray-900">
                      {student.profiles?.full_name}
                    </h4>

                    <p className="text-gray-600 text-sm">
                      {student.profiles?.email}
                    </p>

                    <div className="mt-2 space-y-1 text-sm text-gray-600">

                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4"/>
                        <span>
                          {student.department} - Year {student.year_of_study}
                        </span>
                      </div>

                      {student.profiles?.location && (

                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4"/>
                          <span>
                            {student.profiles.location}
                          </span>
                        </div>

                      )}

                      {student.skills && student.skills.length > 0 && (

                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4"/>
                          <span>
                            {student.skills.slice(0,3).join(', ')}
                          </span>
                        </div>

                      )}

                    </div>

                  </div>

                </div>

                {/* BUTTONS */}
                <div className="mt-4 flex gap-2">

                  <button
                    onClick={()=>startChat(student.user_id)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 
                    bg-indigo-600 text-white text-sm rounded-lg 
                    hover:bg-indigo-700 hover:shadow-lg transition"
                  >
                    <MessageCircle className="w-4 h-4"/>
                    Chat
                  </button>

                  {profile?.role === 'alumni' && (

                    <button
                      onClick={()=>requestMentorship(student.user_id)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 
                      bg-orange-500 text-white text-sm rounded-lg 
                      hover:bg-orange-600 hover:shadow-lg transition"
                    >
                      <Video className="w-4 h-4"/>
                      Mentor
                    </button>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}