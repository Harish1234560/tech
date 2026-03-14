import { useState, useEffect } from 'react';
import { Plus, ThumbsUp, MessageSquare, Award, Search } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export default function Forum() {
  const { profile } = useAuth();
  const [questions, setQuestions] = useState<any[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [answers, setAnswers] = useState<any[]>([]);
  const [showAskModal, setShowAskModal] = useState(false);
  const [newQuestionTitle, setNewQuestionTitle] = useState('');
  const [newQuestionContent, setNewQuestionContent] = useState('');
  const [newQuestionTags, setNewQuestionTags] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (selectedQuestion) {
      loadAnswers(selectedQuestion.id);
    }
  }, [selectedQuestion]);

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('forum_questions')
      .select(`
        *,
        author:author_id (id, full_name, avatar_url)
      `)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setQuestions(data);
    }
  };

  const loadAnswers = async (questionId: string) => {
    const { data, error } = await supabase
      .from('forum_answers')
      .select(`
        *,
        author:author_id (id, full_name, avatar_url)
      `)
      .eq('question_id', questionId)
      .order('upvotes', { ascending: false });

    if (!error && data) {
      setAnswers(data);
    }
  };

  const askQuestion = async () => {
    if (!newQuestionTitle.trim() || !newQuestionContent.trim()) return;

    const tags = newQuestionTags.split(',').map(t => t.trim()).filter(t => t);

    const { error } = await supabase
      .from('forum_questions')
      .insert({
        author_id: profile?.id,
        title: newQuestionTitle,
        content: newQuestionContent,
        tags,
      });

    if (!error) {
      setShowAskModal(false);
      setNewQuestionTitle('');
      setNewQuestionContent('');
      setNewQuestionTags('');
      loadQuestions();
    }
  };

  const postAnswer = async () => {
    if (!newAnswer.trim() || !selectedQuestion) return;

    const { error } = await supabase
      .from('forum_answers')
      .insert({
        question_id: selectedQuestion.id,
        author_id: profile?.id,
        content: newAnswer,
      });

    if (!error) {
      setNewAnswer('');
      loadAnswers(selectedQuestion.id);
    }
  };

  const upvoteQuestion = async (questionId: string) => {
    const { data: existingVote } = await supabase
      .from('forum_votes')
      .select('*')
      .eq('user_id', profile?.id)
      .eq('item_type', 'question')
      .eq('item_id', questionId)
      .maybeSingle();

    if (existingVote) {
      await supabase
        .from('forum_votes')
        .delete()
        .eq('id', existingVote.id);

      await supabase.rpc('decrement_question_upvotes', { question_id: questionId });
    } else {
      await supabase
        .from('forum_votes')
        .insert({
          user_id: profile?.id,
          item_type: 'question',
          item_id: questionId,
        });

      const { data: question } = await supabase
        .from('forum_questions')
        .select('upvotes')
        .eq('id', questionId)
        .single();

      await supabase
        .from('forum_questions')
        .update({ upvotes: (question?.upvotes || 0) + 1 })
        .eq('id', questionId);
    }

    loadQuestions();
  };

  const filteredQuestions = questions.filter(q =>
    q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (selectedQuestion) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedQuestion(null)}
          className="text-custom-navy hover:text-custom-pale font-semibold"
        >
          ← Back to Questions
        </button>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded">
                <ThumbsUp className="w-5 h-5 text-gray-600" />
              </button>
              <span className="font-semibold text-gray-900">{selectedQuestion.upvotes}</span>
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{selectedQuestion.title}</h2>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-custom-navy flex items-center justify-center text-white text-sm font-semibold">
                  {selectedQuestion.author.full_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{selectedQuestion.author.full_name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(selectedQuestion.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap mb-4">{selectedQuestion.content}</p>
              <div className="flex flex-wrap gap-2">
                {selectedQuestion.tags.map((tag: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-custom-pale text-custom-navy text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{answers.length} Answers</h3>
          <div className="space-y-4 mb-6">
            {answers.map((answer) => (
              <div key={answer.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex flex-col items-center gap-2">
                  <button className="p-2 hover:bg-gray-200 rounded">
                    <ThumbsUp className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="text-sm font-semibold text-gray-900">{answer.upvotes}</span>
                  {answer.is_accepted && <Award className="w-5 h-5 text-custom-pale" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-custom-pale flex items-center justify-center text-white text-xs font-semibold">
                      {answer.author.full_name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{answer.author.full_name}</span>
                    <span className="text-xs text-gray-500">
                      {new Date(answer.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{answer.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold text-gray-900 mb-3">Your Answer</h4>
            <textarea
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
              placeholder="Share your knowledge..."
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-navy mb-3"
            />
            <button
              onClick={postAnswer}
              className="px-6 py-2 bg-custom-navy text-white rounded-lg hover:bg-custom-pale transition"
            >
              Post Answer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-navy"
          />
        </div>
        <button
          onClick={() => setShowAskModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-custom-navy text-white rounded-lg hover:bg-custom-pale transition font-semibold whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          Ask Question
        </button>
      </div>

      <div className="space-y-4">
        {filteredQuestions.map((question) => (
          <div
            key={question.id}
            onClick={() => setSelectedQuestion(question)}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-custom-navy">{question.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{question.content}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-semibold">{question.upvotes}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-sm">0 answers</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-custom-navy flex items-center justify-center text-white text-xs font-semibold">
                    {question.author.full_name.charAt(0)}
                  </div>
                  <span className="text-sm text-gray-600">{question.author.full_name}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {question.tags.slice(0, 3).map((tag: string, i: number) => (
                  <span key={i} className="px-2 py-1 bg-custom-pale text-custom-navy text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ask a Question</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={newQuestionTitle}
                  onChange={(e) => setNewQuestionTitle(e.target.value)}
                  placeholder="What's your question?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-navy"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Details</label>
                <textarea
                  value={newQuestionContent}
                  onChange={(e) => setNewQuestionContent(e.target.value)}
                  placeholder="Provide more context and details..."
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-navy"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={newQuestionTags}
                  onChange={(e) => setNewQuestionTags(e.target.value)}
                  placeholder="career, programming, advice"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-navy"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={askQuestion}
                  className="flex-1 px-4 py-2 bg-custom-navy text-white rounded-lg hover:bg-custom-pale transition"
                >
                  Post Question
                </button>
                <button
                  onClick={() => setShowAskModal(false)}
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
