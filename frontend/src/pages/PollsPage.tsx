import { useState, useEffect } from 'react';
import { BarChart2, Plus, Clock, CheckCircle, XCircle, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface PollOption {
  id: string;
  option_text: string;
  votes_count: number;
}

interface Poll {
  id: string;
  title: string;
  description: string;
  created_at: string;
  closes_at: string | null;
  is_active: boolean;
  options: PollOption[];
  total_votes: number;
  user_voted?: boolean;
  user_vote_option_id?: string;
}

export function PollsPage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'closed'>('active');

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/polls');
      const data = await response.json();
      
      // Calculate total votes and add mock user vote data
      const pollsWithVotes = data.map((poll: any) => ({
        ...poll,
        total_votes: poll.options.reduce((sum: number, opt: PollOption) => sum + opt.votes_count, 0),
        user_voted: false // TODO: Get from backend based on JWT
      }));
      
      setPolls(pollsWithVotes);
    } catch (error) {
      console.error('Error fetching polls:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (pollId: string, optionId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/api/polls/${pollId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ option_id: optionId })
      });

      if (response.ok) {
        // Refresh polls to get updated vote counts
        fetchPolls();
      } else {
        const error = await response.json();
        alert(error.detail || 'Erreur lors du vote');
      }
    } catch (error) {
      console.error('Error voting:', error);
      alert('Erreur lors du vote');
    }
  };

  const filteredPolls = polls.filter(poll => {
    if (filter === 'active') return poll.is_active;
    if (filter === 'closed') return !poll.is_active;
    return true;
  });

  const getPercentage = (votes: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
  };

  const isPollExpired = (poll: Poll) => {
    if (!poll.closes_at) return false;
    return new Date(poll.closes_at) < new Date();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <BarChart2 className="w-16 h-16 text-pink-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Sondages Communautaires
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Votez sur les décisions importantes et partagez votre opinion avec la communauté
          </p>
        </motion.div>

        {/* Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Filter Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  filter === 'all'
                    ? 'bg-pink-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Tous ({polls.length})
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  filter === 'active'
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Actifs ({polls.filter(p => p.is_active).length})
              </button>
              <button
                onClick={() => setFilter('closed')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  filter === 'closed'
                    ? 'bg-gray-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Clôturés ({polls.filter(p => !p.is_active).length})
              </button>
            </div>

            {/* Create Poll Button (Admin only) */}
            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Créer un sondage
            </button>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-pink-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Chargement des sondages...</p>
          </div>
        )}

        {/* Polls Grid */}
        {!loading && (
          <div className="grid gap-6">
            {filteredPolls.map((poll, index) => (
              <motion.div
                key={poll.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                {/* Poll Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {poll.title}
                      </h2>
                      {poll.description && (
                        <p className="text-gray-600">{poll.description}</p>
                      )}
                    </div>
                    <div className="ml-4">
                      {poll.is_active && !isPollExpired(poll) ? (
                        <span className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          <CheckCircle className="w-4 h-4" />
                          Actif
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                          <XCircle className="w-4 h-4" />
                          Clôturé
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Poll Meta */}
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{poll.total_votes} vote{poll.total_votes !== 1 ? 's' : ''}</span>
                    </div>
                    {poll.closes_at && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>
                          Clôture: {new Date(poll.closes_at).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Poll Options */}
                <div className="p-6 space-y-3">
                  {poll.options.map((option) => {
                    const percentage = getPercentage(option.votes_count, poll.total_votes);
                    const isUserVote = poll.user_vote_option_id === option.id;
                    const canVote = poll.is_active && !isPollExpired(poll) && !poll.user_voted;

                    return (
                      <div key={option.id} className="relative">
                        <button
                          onClick={() => canVote && handleVote(poll.id, option.id)}
                          disabled={!canVote}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                            canVote
                              ? 'hover:border-pink-500 hover:shadow-md cursor-pointer'
                              : 'cursor-not-allowed'
                          } ${
                            isUserVote
                              ? 'border-pink-500 bg-pink-50'
                              : 'border-gray-200 bg-white'
                          }`}
                        >
                          {/* Progress Bar */}
                          <div
                            className="absolute inset-0 bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl transition-all duration-500"
                            style={{ width: `${percentage}%`, opacity: 0.3 }}
                          ></div>

                          {/* Option Content */}
                          <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {isUserVote && (
                                <CheckCircle className="w-5 h-5 text-pink-600" />
                              )}
                              <span className="font-medium text-gray-900">
                                {option.option_text}
                              </span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-gray-500">
                                {option.votes_count} vote{option.votes_count !== 1 ? 's' : ''}
                              </span>
                              <span className="text-lg font-bold text-pink-600 min-w-[3rem] text-right">
                                {percentage}%
                              </span>
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Poll Footer */}
                {poll.user_voted && (
                  <div className="px-6 pb-6">
                    <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                      <CheckCircle className="w-4 h-4" />
                      <span>Vous avez déjà voté sur ce sondage</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredPolls.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 bg-white rounded-2xl shadow-lg"
          >
            <BarChart2 className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun sondage {filter !== 'all' && filter}
            </h3>
            <p className="text-gray-600">
              {filter === 'active'
                ? 'Il n\'y a pas de sondages actifs pour le moment'
                : filter === 'closed'
                ? 'Aucun sondage clôturé'
                : 'Aucun sondage disponible'}
            </p>
          </motion.div>
        )}
      </div>

      {/* Create Poll Modal (TODO: Implement) */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full"
          >
            <h3 className="text-2xl font-bold mb-4">Créer un nouveau sondage</h3>
            <p className="text-gray-600 mb-6">
              Fonctionnalité à implémenter avec formulaire complet
            </p>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Fermer
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
