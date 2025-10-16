import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Calendar, Users, Award, ArrowRight, Sparkles, Trophy, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  max_attendees: number;
}

export function HomePage() {
  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ['events'],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/api/events`);
      return res.json();
    },
  });

  const upcomingEvents = events?.slice(0, 3) || [];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Communauté AI Dev Club</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Rejoignez la Révolution
              <br />
              <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                de l'Intelligence Artificielle
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto">
              Apprenez, construisez et partagez des projets IA innovants avec une communauté passionnée de développeurs et d'experts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="group bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl hover:shadow-2xl flex items-center gap-2"
              >
                Rejoindre Gratuitement
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/events"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
              >
                Découvrir les Événements
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-indigo-600" />
              <div className="text-4xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600">Membres Actifs</div>
            </motion.div>
            
            <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-purple-600" />
              <div className="text-4xl font-bold text-gray-900 mb-2">{events?.length || 0}</div>
              <div className="text-gray-600">Événements à Venir</div>
            </motion.div>
            
            <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Award className="w-12 h-12 mx-auto mb-4 text-pink-600" />
              <div className="text-4xl font-bold text-gray-900 mb-2">150+</div>
              <div className="text-gray-600">Badges Débloqués</div>
            </motion.div>
            
            <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
              <div className="text-4xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Projets Créés</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Événements à Venir</h2>
              <p className="text-gray-600">Participez à nos workshops, conférences et meetups</p>
            </div>
            <Link
              to="/events"
              className="hidden md:flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold"
            >
              Voir tous les événements
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : upcomingEvents.length > 0 ? (
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {upcomingEvents.map((event) => (
                <motion.div key={event.id} variants={item}>
                  <Link
                    to={`/events/${event.id}`}
                    className="block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                  >
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2"></div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{format(new Date(event.event_date), 'dd MMMM yyyy')}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                        {event.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {event.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">{event.location}</span>
                        <span className="text-indigo-600 font-semibold">
                          {event.max_attendees} places
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-lg">Aucun événement programmé pour le moment</p>
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold"
            >
              Voir tous les événements
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900 text-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pourquoi Rejoindre Notre Communauté?</h2>
            <p className="text-gray-400 text-lg">Développez vos compétences en IA avec les meilleurs</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={item} className="bg-gray-800 rounded-2xl p-8">
              <Target className="w-12 h-12 text-indigo-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Workshops Pratiques</h3>
              <p className="text-gray-400">
                Apprenez en construisant des projets réels avec des experts de l'industrie
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-gray-800 rounded-2xl p-8">
              <Users className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Networking</h3>
              <p className="text-gray-400">
                Connectez-vous avec des développeurs et des innovateurs partageant votre passion
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-gray-800 rounded-2xl p-8">
              <Award className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Badges & Récompenses</h3>
              <p className="text-gray-400">
                Gagnez des badges numériques et des certificats pour vos accomplissements
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white shadow-2xl"
          >
            <h2 className="text-4xl font-bold mb-4">
              Prêt à Commencer Votre Aventure IA?
            </h2>
            <p className="text-xl text-indigo-100 mb-8">
              Rejoignez-nous dès aujourd'hui et accédez à des ressources exclusives, des événements et une communauté active.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl hover:shadow-2xl"
            >
              Créer Mon Compte Gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
