import { useState, useEffect } from 'react';
import {
  Shield,
  Users,
  Calendar,
  Award,
  BarChart2,
  ClipboardList,
  TrendingUp,
  UserPlus,
  Activity,
  Settings,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { motion } from 'framer-motion';

interface Stats {
  totalUsers: number;
  totalEvents: number;
  totalBadges: number;
  totalPolls: number;
  totalForms: number;
  activeEvents: number;
  recentRegistrations: number;
}

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'events' | 'badges' | 'polls' | 'forms'>('overview');
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalEvents: 0,
    totalBadges: 0,
    totalPolls: 0,
    totalForms: 0,
    activeEvents: 0,
    recentRegistrations: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch from multiple endpoints
      const [events, badges, polls, forms] = await Promise.all([
        fetch('http://localhost:8000/api/events').then(r => r.json()),
        fetch('http://localhost:8000/api/badges').then(r => r.json()),
        fetch('http://localhost:8000/api/polls').then(r => r.json()),
        fetch('http://localhost:8000/api/forms').then(r => r.json())
      ]);

      setStats({
        totalUsers: 150, // TODO: Get from backend
        totalEvents: events.length,
        totalBadges: badges.length,
        totalPolls: polls.length,
        totalForms: forms.length,
        activeEvents: events.filter((e: any) => new Date(e.date) > new Date()).length,
        recentRegistrations: 24 // TODO: Get from backend
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Utilisateurs',
      value: stats.totalUsers,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Événements',
      value: stats.totalEvents,
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      change: `${stats.activeEvents} actifs`,
      changeType: 'neutral'
    },
    {
      title: 'Badges',
      value: stats.totalBadges,
      icon: Award,
      color: 'from-yellow-500 to-orange-600',
      change: '8 types',
      changeType: 'neutral'
    },
    {
      title: 'Sondages',
      value: stats.totalPolls,
      icon: BarChart2,
      color: 'from-pink-500 to-pink-600',
      change: '3 actifs',
      changeType: 'neutral'
    },
    {
      title: 'Formulaires',
      value: stats.totalForms,
      icon: ClipboardList,
      color: 'from-green-500 to-green-600',
      change: '2 actifs',
      changeType: 'neutral'
    },
    {
      title: 'Inscriptions (7j)',
      value: stats.recentRegistrations,
      icon: TrendingUp,
      color: 'from-indigo-500 to-indigo-600',
      change: '+18%',
      changeType: 'positive'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: Activity },
    { id: 'users', label: 'Utilisateurs', icon: Users },
    { id: 'events', label: 'Événements', icon: Calendar },
    { id: 'badges', label: 'Badges', icon: Award },
    { id: 'polls', label: 'Sondages', icon: BarChart2 },
    { id: 'forms', label: 'Formulaires', icon: ClipboardList }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-9 h-9 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Administration</h1>
              <p className="text-gray-600">Gérez votre communauté AI Dev Club</p>
            </div>
          </div>

          {/* Admin Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-200 rounded-lg">
            <Shield className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-900">Administrateur</span>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-2 mb-8 overflow-x-auto"
        >
          <div className="flex gap-2 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {statCards.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' :
                      stat.changeType === 'negative' ? 'text-red-600' :
                      'text-gray-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">
                    {loading ? '...' : stat.value}
                  </h3>
                  <p className="text-gray-600 text-sm">{stat.title}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Actions Rapides</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all">
                  <Calendar className="w-6 h-6 text-purple-600" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Créer Événement</div>
                    <div className="text-xs text-gray-600">Nouvel événement</div>
                  </div>
                </button>

                <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-pink-500 hover:bg-pink-50 transition-all">
                  <Award className="w-6 h-6 text-pink-600" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Nouveau Badge</div>
                    <div className="text-xs text-gray-600">Créer badge</div>
                  </div>
                </button>

                <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all">
                  <BarChart2 className="w-6 h-6 text-green-600" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Créer Sondage</div>
                    <div className="text-xs text-gray-600">Nouveau sondage</div>
                  </div>
                </button>

                <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all">
                  <UserPlus className="w-6 h-6 text-blue-600" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Inviter Membre</div>
                    <div className="text-xs text-gray-600">Ajouter utilisateur</div>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Activité Récente</h2>
                <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                  Voir tout
                </button>
              </div>
              
              <div className="space-y-4">
                {[
                  { type: 'event', text: 'Nouvel événement "Workshop IA" créé', time: 'Il y a 2h', icon: Calendar, color: 'purple' },
                  { type: 'badge', text: '15 badges "Early Adopter" attribués', time: 'Il y a 5h', icon: Award, color: 'yellow' },
                  { type: 'user', text: '8 nouveaux membres inscrits', time: 'Il y a 1j', icon: Users, color: 'blue' },
                  { type: 'poll', text: 'Sondage "Prochain thème" clôturé', time: 'Il y a 2j', icon: BarChart2, color: 'pink' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`w-10 h-10 bg-${activity.color}-100 rounded-lg flex items-center justify-center`}>
                      <activity.icon className={`w-5 h-5 text-${activity.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.text}</p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* Other Tabs Placeholders */}
        {activeTab !== 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
          >
            <Settings className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Gestion des {tabs.find(t => t.id === activeTab)?.label}
            </h3>
            <p className="text-gray-600 mb-6">
              Interface de gestion avancée en cours de développement
            </p>
            <div className="flex gap-3 justify-center">
              <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                <Eye className="w-5 h-5" />
                Voir les {tabs.find(t => t.id === activeTab)?.label.toLowerCase()}
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Edit className="w-5 h-5" />
                Gérer
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
