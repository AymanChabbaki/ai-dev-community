import { User, Mail, MapPin, Calendar, Award, Edit, Save, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import QRCode from 'qrcode.react';
import { useAuth } from '../contexts/AuthContext';

export function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  
  // Use logged-in user data from AuthContext
  const [profile, setProfile] = useState({
    name: user?.full_name || user?.username || 'User',
    email: user?.email || '',
    location: 'Casablanca, Maroc',
    bio: user?.is_superuser 
      ? 'Administrateur de la plateforme AI Dev Club. Gestion de la communauté et organisation des événements.' 
      : 'Passionné d\'IA et de développement. Toujours à la recherche de nouveaux défis.',
    joinDate: '2024-01-15',
    badges: ['Early Adopter', 'Event Organizer', 'Community Leader', 'AI Enthusiast', 'Top Contributor'],
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-bold">{profile.name}</h1>
                  {user?.is_superuser && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-400 text-yellow-900 rounded-lg text-sm font-semibold">
                      <Shield className="w-4 h-4" />
                      Admin
                    </span>
                  )}
                </div>
                <p className="text-indigo-100">{profile.email}</p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-colors flex items-center gap-2"
              >
                {isEditing ? <Save className="w-5 h-5" /> : <Edit className="w-5 h-5" />}
                {isEditing ? 'Sauvegarder' : 'Modifier'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations Personnelles</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom complet
                    </label>
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={profile.name}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={profile.email}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Localisation
                    </label>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={profile.location}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={profile.bio}
                      disabled={!isEditing}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-50 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <Award className="w-7 h-7 text-indigo-600" />
                  Mes Badges
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {profile.badges.map((badge, index) => (
                    <motion.div
                      key={badge}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl p-4 text-center text-white"
                    >
                      <Award className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm font-semibold">{badge}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold relative">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                  {user?.is_superuser && (
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-white">
                      <Shield className="w-5 h-5 text-yellow-900" />
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{profile.name}</h3>
                <p className="text-gray-600 mb-4">
                  {user?.is_superuser ? 'Administrateur' : 'Membre actif'}
                </p>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    Membre depuis {new Date(profile.joinDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Mon QR Code</h3>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <QRCode value={`user-${profile.email}`} size={200} className="mx-auto" />
                </div>
                <p className="text-sm text-gray-600 text-center mt-4">
                  Utilisez ce code pour un check-in rapide aux événements
                </p>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Statistiques</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Événements</span>
                    <span className="font-bold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Badges</span>
                    <span className="font-bold">{profile.badges.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Connections</span>
                    <span className="font-bold">42</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
