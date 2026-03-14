import { useState, useEffect } from 'react';
import { Calendar, Clock, Users, MapPin, Plus, Check } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export default function Events() {
  const { profile } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [myRegistrations, setMyRegistrations] = useState<Set<string>>(new Set());
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    event_type: 'workshop',
    scheduled_at: '',
    duration_minutes: 60,
    meeting_link: '',
    max_participants: 50,
    tags: '',
  });

  useEffect(() => {
    loadEvents();
    loadMyRegistrations();
  }, [profile]);

  const loadEvents = async () => {
    const { data, error } = await supabase
      .from('events')
      .select(`
        *,
        organizer:organizer_id (id, full_name, avatar_url),
        registrations:event_registrations(count)
      `)
      .eq('is_published', true)
      .gte('scheduled_at', new Date().toISOString())
      .order('scheduled_at', { ascending: true });

    if (!error && data) {
      setEvents(data);
    }
  };

  const loadMyRegistrations = async () => {
    if (!profile) return;

    const { data, error } = await supabase
      .from('event_registrations')
      .select('event_id')
      .eq('user_id', profile.id)
      .eq('status', 'registered');

    if (!error && data) {
      setMyRegistrations(new Set(data.map(r => r.event_id)));
    }
  };

  const createEvent = async () => {
    if (!newEvent.title.trim() || !newEvent.scheduled_at) return;

    const tags = newEvent.tags.split(',').map(t => t.trim()).filter(t => t);

    const { error } = await supabase
      .from('events')
      .insert({
        organizer_id: profile?.id,
        title: newEvent.title,
        description: newEvent.description,
        event_type: newEvent.event_type,
        scheduled_at: newEvent.scheduled_at,
        duration_minutes: newEvent.duration_minutes,
        meeting_link: newEvent.meeting_link,
        max_participants: newEvent.max_participants,
        tags,
        is_published: true,
      });

    if (!error) {
      setShowCreateModal(false);
      setNewEvent({
        title: '',
        description: '',
        event_type: 'workshop',
        scheduled_at: '',
        duration_minutes: 60,
        meeting_link: '',
        max_participants: 50,
        tags: '',
      });
      loadEvents();
    }
  };

  const registerForEvent = async (eventId: string) => {
    const { error } = await supabase
      .from('event_registrations')
      .insert({
        event_id: eventId,
        user_id: profile?.id,
        status: 'registered',
      });

    if (!error) {
      loadMyRegistrations();
    }
  };

  const unregisterFromEvent = async (eventId: string) => {
    const { error } = await supabase
      .from('event_registrations')
      .delete()
      .eq('event_id', eventId)
      .eq('user_id', profile?.id);

    if (!error) {
      loadMyRegistrations();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Upcoming Events</h3>
          <p className="text-gray-600">Join workshops and webinars hosted by alumni</p>
        </div>
        {(profile?.role === 'alumni' || profile?.role === 'admin') && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-custom-navy text-white rounded-lg hover:bg-custom-pale transition font-semibold"
          >
            <Plus className="w-5 h-5" />
            Create Event
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((event) => {
          const isRegistered = myRegistrations.has(event.id);
          const eventDate = new Date(event.scheduled_at);

          return (
            <div key={event.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <span className="px-3 py-1 bg-custom-pale text-custom-navy text-xs font-semibold rounded-full">
                    {event.event_type}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{event.title}</h3>
                </div>
                {isRegistered && (
                  <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    <Check className="w-4 h-4" />
                    Registered
                  </div>
                )}
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{eventDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">
                    {eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {event.duration_minutes} min
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Max {event.max_participants} participants</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                  {event.organizer.full_name.charAt(0)}
                </div>
                <span className="text-sm text-gray-600">Hosted by {event.organizer.full_name}</span>
              </div>

              {event.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.tags.map((tag: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {isRegistered ? (
                <div className="flex gap-2">
                  {event.meeting_link && (
                    <a
                      href={event.meeting_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center font-semibold"
                    >
                      Join Meeting
                    </a>
                  )}
                  <button
                    onClick={() => unregisterFromEvent(event.id)}
                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-semibold"
                  >
                    Unregister
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => registerForEvent(event.id)}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Register Now
                </button>
              )}
            </div>
          );
        })}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No upcoming events</p>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Create Event</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  placeholder="Introduction to Web Development"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
                <select
                  value={newEvent.event_type}
                  onChange={(e) => setNewEvent({ ...newEvent, event_type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="workshop">Workshop</option>
                  <option value="webinar">Webinar</option>
                  <option value="talk">Talk</option>
                  <option value="networking">Networking</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={newEvent.scheduled_at}
                    onChange={(e) => setNewEvent({ ...newEvent, scheduled_at: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                  <input
                    type="number"
                    value={newEvent.duration_minutes}
                    onChange={(e) => setNewEvent({ ...newEvent, duration_minutes: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Meeting Link</label>
                <input
                  type="url"
                  value={newEvent.meeting_link}
                  onChange={(e) => setNewEvent({ ...newEvent, meeting_link: e.target.value })}
                  placeholder="https://meet.google.com/..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Participants</label>
                <input
                  type="number"
                  value={newEvent.max_participants}
                  onChange={(e) => setNewEvent({ ...newEvent, max_participants: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={newEvent.tags}
                  onChange={(e) => setNewEvent({ ...newEvent, tags: e.target.value })}
                  placeholder="web-dev, beginner, coding"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={createEvent}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Create Event
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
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
