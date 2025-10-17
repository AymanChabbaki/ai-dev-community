import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Award,
  BarChart2,
  ClipboardList,
  Settings,
  Bell,
  Search,
  Plus,
  TrendingUp,
  Activity,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  ChevronRight,
  UserPlus,
  CalendarPlus,
  Shield,
  LogOut,
  Menu,
  X,
  Home,
  FileText,
  Download,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getRoleLabel, getRoleBadgeColor } from '../utils/roleHelpers';

interface Stats {
  totalUsers: number;
  totalEvents: number;
  totalBadges: number;
  totalPolls: number;
  totalForms: number;
  activeEvents: number;
  recentRegistrations: number;
}

type MenuItem = 'dashboard' | 'users' | 'events' | 'badges' | 'polls' | 'forms' | 'profile' | 'settings';

type ChangeType = 'positive' | 'negative' | 'neutral';

export function AdminPage() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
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
      const [events, badges, polls, forms] = await Promise.all([
        fetch('http://localhost:8000/api/events').then(r => r.json()),
        fetch('http://localhost:8000/api/badges').then(r => r.json()),
        fetch('http://localhost:8000/api/polls').then(r => r.json()),
        fetch('http://localhost:8000/api/forms').then(r => r.json())
      ]);

      setStats({
        totalUsers: 150,
        totalEvents: events.length,
        totalBadges: badges.length,
        totalPolls: polls.length,
        totalForms: forms.length,
        activeEvents: events.filter((e: any) => new Date(e.date) > new Date()).length,
        recentRegistrations: 24
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { id: 'dashboard' as MenuItem, label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'users' as MenuItem, label: 'Utilisateurs', icon: Users, badge: stats.totalUsers },
    { id: 'events' as MenuItem, label: 'Événements', icon: Calendar, badge: stats.activeEvents },
    { id: 'badges' as MenuItem, label: 'Badges', icon: Award, badge: stats.totalBadges },
    { id: 'polls' as MenuItem, label: 'Sondages', icon: BarChart2, badge: stats.totalPolls },
    { id: 'forms' as MenuItem, label: 'Formulaires', icon: ClipboardList, badge: stats.totalForms },
    { id: 'profile' as MenuItem, label: 'Mon Profil', icon: User, badge: null },
    { id: 'settings' as MenuItem, label: 'Paramètres', icon: Settings, badge: null },
  ];

  const statCards: Array<{
    title: string;
    value: number;
    icon: any;
    color: string;
    bgColor: string;
    iconColor: string;
    change: string;
    changeType: ChangeType;
  }> = [
    {
      title: 'Utilisateurs Total',
      value: stats.totalUsers,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Événements Actifs',
      value: stats.activeEvents,
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      change: `${stats.totalEvents} total`,
      changeType: 'neutral'
    },
    {
      title: 'Badges Disponibles',
      value: stats.totalBadges,
      icon: Award,
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      change: '8 types',
      changeType: 'neutral'
    },
    {
      title: 'Inscriptions (7j)',
      value: stats.recentRegistrations,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      change: '+18%',
      changeType: 'positive'
    }
  ];

  const recentActivities = [
    { type: 'event', text: 'Nouvel événement "Workshop IA" créé', time: 'Il y a 2h', icon: Calendar, color: 'purple' },
    { type: 'badge', text: '15 badges "Early Adopter" attribués', time: 'Il y a 5h', icon: Award, color: 'yellow' },
    { type: 'user', text: '8 nouveaux membres inscrits', time: 'Il y a 1j', icon: Users, color: 'blue' },
    { type: 'poll', text: 'Sondage "Prochain thème" clôturé', time: 'Il y a 2j', icon: BarChart2, color: 'pink' },
    { type: 'form', text: '23 nouvelles réponses au formulaire "Feedback"', time: 'Il y a 3j', icon: FileText, color: 'green' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 80 : 280 }}
        className="bg-gradient-to-b from-indigo-900 via-indigo-800 to-purple-900 text-white flex-shrink-0 hidden md:flex flex-col shadow-2xl"
      >
        {/* Logo & Toggle */}
        <div className="p-6 flex items-center justify-between border-b border-indigo-700/50">
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Admin Panel</h1>
                <p className="text-xs text-indigo-300">AI Dev Club</p>
              </div>
            </motion.div>
          )}
          {sidebarCollapsed && (
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mx-auto">
              <Shield className="w-6 h-6 text-white" />
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden md:block text-indigo-300 hover:text-white transition-colors ml-auto"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeMenu === item.id
                  ? 'bg-white text-indigo-900 shadow-lg'
                  : 'text-indigo-100 hover:bg-indigo-800/50'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && (
                <>
                  <span className="flex-1 text-left font-medium">{item.label}</span>
                  {item.badge !== null && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      activeMenu === item.id
                        ? 'bg-indigo-100 text-indigo-900'
                        : 'bg-indigo-800/50 text-indigo-200'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-indigo-700/50">
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm truncate">{user?.username || 'Admin'}</p>
                <p className="text-xs text-indigo-300 truncate">{user?.email}</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-3">
              {user?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
          )}
          
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-indigo-800/50 hover:bg-indigo-700/50 transition-colors ${
                sidebarCollapsed ? 'px-2' : ''
              }`}
              title="Accueil"
            >
              <Home className="w-4 h-4" />
              {!sidebarCollapsed && <span className="text-sm">Accueil</span>}
            </button>
            <button
              onClick={handleLogout}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition-colors ${
                sidebarCollapsed ? 'px-2' : ''
              }`}
              title="Déconnexion"
            >
              <LogOut className="w-4 h-4" />
              {!sidebarCollapsed && <span className="text-sm">Logout</span>}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed inset-y-0 left-0 w-80 bg-gradient-to-b from-indigo-900 via-indigo-800 to-purple-900 text-white z-50 md:hidden shadow-2xl"
            >
              <div className="p-6 flex items-center justify-between border-b border-indigo-700/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="font-bold text-lg">Admin Panel</h1>
                    <p className="text-xs text-indigo-300">AI Dev Club</p>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-indigo-300 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="p-4 space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveMenu(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeMenu === item.id
                        ? 'bg-white text-indigo-900 shadow-lg'
                        : 'text-indigo-100 hover:bg-indigo-800/50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="flex-1 text-left font-medium">{item.label}</span>
                    {item.badge !== null && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        activeMenu === item.id
                          ? 'bg-indigo-100 text-indigo-900'
                          : 'bg-indigo-800/50 text-indigo-200'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-gray-600 hover:text-gray-900"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 capitalize">
                {activeMenu}
              </h2>
              <p className="text-sm text-gray-600">Gérez votre plateforme</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="bg-transparent border-none outline-none text-sm w-64"
              />
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Mobile User */}
            <div className="md:hidden w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
              {user?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {activeMenu === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                      </div>
                      <span className={`text-sm font-medium px-2 py-1 rounded-lg ${
                        stat.changeType === 'positive' ? 'text-green-700 bg-green-100' :
                        stat.changeType === 'negative' ? 'text-red-700 bg-red-100' :
                        'text-gray-700 bg-gray-100'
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
              </div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-indigo-600" />
                  Actions Rapides
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button className="group flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all">
                    <CalendarPlus className="w-6 h-6 text-purple-600" />
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 group-hover:text-purple-900">Créer Événement</div>
                      <div className="text-xs text-gray-600">Nouvel événement</div>
                    </div>
                  </button>

                  <button className="group flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-yellow-500 hover:bg-yellow-50 transition-all">
                    <Award className="w-6 h-6 text-yellow-600" />
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 group-hover:text-yellow-900">Nouveau Badge</div>
                      <div className="text-xs text-gray-600">Créer badge</div>
                    </div>
                  </button>

                  <button className="group flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-pink-500 hover:bg-pink-50 transition-all">
                    <BarChart2 className="w-6 h-6 text-pink-600" />
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 group-hover:text-pink-900">Créer Sondage</div>
                      <div className="text-xs text-gray-600">Nouveau sondage</div>
                    </div>
                  </button>

                  <button className="group flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all">
                    <UserPlus className="w-6 h-6 text-blue-600" />
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 group-hover:text-blue-900">Inviter Membre</div>
                      <div className="text-xs text-gray-600">Ajouter utilisateur</div>
                    </div>
                  </button>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-indigo-600" />
                      Activité Récente
                    </h3>
                    <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center gap-1">
                      Voir tout
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                        <div className={`w-10 h-10 bg-${activity.color}-50 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <activity.icon className={`w-5 h-5 text-${activity.color}-600`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 text-sm truncate">{activity.text}</p>
                          <p className="text-xs text-gray-600">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-sm p-6 text-white"
                >
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Statistiques Clés
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                      <span className="text-indigo-100">Taux d'engagement</span>
                      <span className="font-bold text-xl">87%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                      <span className="text-indigo-100">Événements ce mois</span>
                      <span className="font-bold text-xl">{stats.totalEvents}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                      <span className="text-indigo-100">Nouveaux membres</span>
                      <span className="font-bold text-xl">+{stats.recentRegistrations}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                      <span className="text-indigo-100">Badges attribués</span>
                      <span className="font-bold text-xl">156</span>
                    </div>
                  </div>

                  <button className="w-full mt-6 px-4 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    Télécharger le rapport
                  </button>
                </motion.div>
              </div>
            </div>
          )}

          {/* Profile Section */}
          {activeMenu === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Profile Header Card */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30">
                    {user?.username?.charAt(0).toUpperCase() || 'A'}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-2">{user?.full_name || user?.username || 'Administrateur'}</h2>
                    <p className="text-indigo-100 text-lg mb-1">{user?.email}</p>
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      <span className="font-semibold">{getRoleLabel(user?.role)}</span>
                    </div>
                    {user?.position && (
                      <p className="text-indigo-200 text-sm mt-1">📋 {user.position}</p>
                    )}
                  </div>
                  <button className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors flex items-center gap-2">
                    <Edit className="w-5 h-5" />
                    Modifier
                  </button>
                </div>
              </div>

              {/* Profile Information */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Personal Information */}
                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-indigo-600" />
                    Informations Personnelles
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Nom d'utilisateur</label>
                      <input
                        type="text"
                        value={user?.username || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Nom complet</label>
                      <input
                        type="text"
                        value={user?.full_name || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                      <input
                        type="email"
                        value={user?.email || ''}
                        readOnly
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Rôle</label>
                      <div className={`flex items-center gap-2 px-4 py-3 border-2 rounded-lg ${getRoleBadgeColor(user?.role)}`}>
                        <Shield className="w-5 h-5" />
                        <span className="font-semibold">{getRoleLabel(user?.role)}</span>
                      </div>
                    </div>
                    {user?.position && (
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Position</label>
                        <input
                          type="text"
                          value={user.position}
                          readOnly
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900"
                        />
                      </div>
                    )}
                    {user?.bio && (
                      <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Bio</label>
                        <textarea
                          value={user.bio}
                          readOnly
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 resize-none"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Account Settings */}
                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-indigo-600" />
                    Paramètres du Compte
                  </h3>
                  <div className="space-y-4">
                    <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Edit className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-gray-900">Modifier le profil</div>
                          <div className="text-sm text-gray-600">Mettre à jour vos informations</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                    </button>

                    <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Shield className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-gray-900">Changer le mot de passe</div>
                          <div className="text-sm text-gray-600">Sécuriser votre compte</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                    </button>

                    <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <Bell className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-gray-900">Notifications</div>
                          <div className="text-sm text-gray-600">Gérer vos préférences</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                    </button>

                    <button className="w-full flex items-center justify-between p-4 bg-red-50 hover:bg-red-100 rounded-lg transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <LogOut className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-red-900">Déconnexion</div>
                          <div className="text-sm text-red-600">Quitter votre session</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-red-400 group-hover:text-red-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Activity Stats */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  Activité Récente
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-blue-50 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{stats.totalEvents}</div>
                    <div className="text-sm text-blue-900">Événements créés</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-xl">
                    <div className="text-3xl font-bold text-purple-600 mb-1">{stats.totalBadges}</div>
                    <div className="text-sm text-purple-900">Badges attribués</div>
                  </div>
                  <div className="p-4 bg-pink-50 rounded-xl">
                    <div className="text-3xl font-bold text-pink-600 mb-1">{stats.totalPolls}</div>
                    <div className="text-sm text-pink-900">Sondages créés</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-xl">
                    <div className="text-3xl font-bold text-green-600 mb-1">{stats.totalUsers}</div>
                    <div className="text-sm text-green-900">Utilisateurs gérés</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Other Menu Placeholders */}
          {activeMenu !== 'dashboard' && activeMenu !== 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-2xl flex items-center justify-center">
                {(() => {
                  const menuItem = menuItems.find(item => item.id === activeMenu);
                  const IconComponent = menuItem?.icon;
                  return IconComponent ? <IconComponent className="w-10 h-10 text-gray-400" /> : null;
                })()}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2 capitalize">
                {activeMenu}
              </h3>
              <p className="text-gray-600 mb-6">
                Cette section est en cours de développement
              </p>
              <button
                onClick={() => setActiveMenu('dashboard')}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
              >
                <LayoutDashboard className="w-5 h-5" />
                Retour au Dashboard
              </button>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
