import { Calendar, Award, BarChart3, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function DashboardPage() {
  const { user: authUser } = useAuth();
  
  // Use logged-in user data
  const user = {
    name: authUser?.full_name || authUser?.username || 'User',
    badges: 5,
    eventsAttended: 8,
    upcomingEvents: 2,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bienvenue, {user.name}!
          </h1>
          <p className="text-gray-600">Voici votre tableau de bord personnel</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <Award className="w-10 h-10 text-indigo-600" />
              <span className="text-3xl font-bold text-gray-900">{user.badges}</span>
            </div>
            <h3 className="text-gray-600 font-medium">Badges Gagnés</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <Calendar className="w-10 h-10 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">{user.eventsAttended}</span>
            </div>
            <h3 className="text-gray-600 font-medium">Événements Participés</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-10 h-10 text-pink-600" />
              <span className="text-3xl font-bold text-gray-900">{user.upcomingEvents}</span>
            </div>
            <h3 className="text-gray-600 font-medium">Événements à Venir</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-green-600" />
              <span className="text-3xl font-bold text-gray-900">42</span>
            </div>
            <h3 className="text-gray-600 font-medium">Connections</h3>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Actions Rapides</h2>
            <div className="space-y-4">
              <Link
                to="/events"
                className="block p-4 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors"
              >
                <h3 className="font-semibold text-indigo-900 mb-1">Découvrir les Événements</h3>
                <p className="text-sm text-indigo-700">Trouvez votre prochain workshop ou meetup</p>
              </Link>
              <Link
                to="/profile"
                className="block p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors"
              >
                <h3 className="font-semibold text-purple-900 mb-1">Compléter Mon Profil</h3>
                <p className="text-sm text-purple-700">Ajoutez vos compétences et intérêts</p>
              </Link>
              <Link
                to="/polls"
                className="block p-4 bg-pink-50 hover:bg-pink-100 rounded-xl transition-colors"
              >
                <h3 className="font-semibold text-pink-900 mb-1">Participer aux Sondages</h3>
                <p className="text-sm text-pink-700">Donnez votre avis sur les prochains événements</p>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes Badges</h2>
            <div className="grid grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl ${
                    i < user.badges
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-500'
                      : 'bg-gray-200'
                  } flex items-center justify-center`}
                >
                  {i < user.badges ? (
                    <Award className="w-8 h-8 text-white" />
                  ) : (
                    <div className="w-8 h-8 border-2 border-dashed border-gray-400 rounded-full"></div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
