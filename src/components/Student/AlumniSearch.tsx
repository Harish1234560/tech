import { useState, useEffect } from 'react';
import { Search, Briefcase, MapPin, Award, Send } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export default function AlumniSearch() {
  const { profile } = useAuth();
  const [alumni, setAlumni] = useState<any[]>([]);
  const [filteredAlumni, setFilteredAlumni] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [showRequestModal, setShowRequestModal] = useState<string | null>(null);
  const [requestMessage, setRequestMessage] = useState('');
  const [requestTopic, setRequestTopic] = useState('');

  useEffect(() => {
    loadAlumni();
  }, []);

  useEffect(() => {
    filterAlumni();
  }, [searchTerm, skillFilter, industryFilter, alumni]);

  const loadAlumni = async () => {
    const { data, error } = await supabase
      .from('alumni_profiles')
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
      .eq('is_verified', true)
      .eq('mentor_availability', true);

    if (!error && data) {
      setAlumni(data);
      setFilteredAlumni(data);
    }
  };

  const filterAlumni = () => {
    let filtered = [...alumni];

    if (searchTerm) {
      filtered = filtered.filter(a =>
        a.profiles.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.job_title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (skillFilter) {
      filtered = filtered.filter(a =>
        a.skills.some((skill: string) => skill.toLowerCase().includes(skillFilter.toLowerCase()))
      );
    }

    if (industryFilter) {
      filtered = filtered.filter(a =>
        a.industry?.toLowerCase().includes(industryFilter.toLowerCase())
      );
    }

    setFilteredAlumni(filtered);
  };

  const sendMentorshipRequest = async (alumniId: string) => {
    try {
      const { error } = await supabase
        .from('mentorship_requests')
        .insert({
          student_id: profile?.id,
          alumni_id: alumniId,
          message: requestMessage,
          topic: requestTopic,
          status: 'pending',
        });

      if (!error) {
        setShowRequestModal(null);
        setRequestMessage('');
        setRequestTopic('');
        alert('Mentorship request sent successfully!');
      }
    } catch (error) {
      console.error('Error sending request:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, company, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <input
            type="text"
            placeholder="Filter by skill"
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Filter by industry"
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlumni.map((alumni) => (
          <div key={alumni.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                {alumni.profiles.full_name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 truncate">{alumni.profiles.full_name}</h3>
                <p className="text-sm text-gray-600 truncate">{alumni.job_title}</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <Briefcase className="w-4 h-4" />
                  <span className="truncate">{alumni.company}</span>
                </div>
              </div>
            </div>

            {alumni.profiles.bio && (
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{alumni.profiles.bio}</p>
            )}

            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <MapPin className="w-4 h-4" />
              <span>{alumni.profiles.location || 'Remote'}</span>
            </div>

            <div className="flex items-center gap-2 text-sm mb-4">
              <Award className="w-4 h-4 text-orange-500" />
              <span className="font-semibold text-orange-600">{alumni.reputation_score.toFixed(1)}/5.0</span>
              <span className="text-gray-500">({alumni.mentorship_hours}h mentored)</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {alumni.skills.slice(0, 3).map((skill: string, i: number) => (
                <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                  {skill}
                </span>
              ))}
              {alumni.skills.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                  +{alumni.skills.length - 3} more
                </span>
              )}
            </div>

            <button
              onClick={() => setShowRequestModal(alumni.profiles.id)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              <Send className="w-4 h-4" />
              Request Mentorship
            </button>
          </div>
        ))}
      </div>

      {filteredAlumni.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No mentors found matching your criteria</p>
        </div>
      )}

      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Request Mentorship</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Topic</label>
                <input
                  type="text"
                  value={requestTopic}
                  onChange={(e) => setRequestTopic(e.target.value)}
                  placeholder="e.g., Career advice, Technical guidance"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Introduce yourself and explain why you'd like their mentorship..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => sendMentorshipRequest(showRequestModal)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Send Request
                </button>
                <button
                  onClick={() => setShowRequestModal(null)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
