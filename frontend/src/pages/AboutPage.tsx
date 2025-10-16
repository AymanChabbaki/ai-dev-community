import { motion } from 'framer-motion';
import { Target, Users, Rocket, Heart, Award, Globe } from 'lucide-react';

export function AboutPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            À Propos de Notre Communauté
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-100"
          >
            Une communauté passionnée dédiée à l'avancement de l'intelligence artificielle
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-12 mb-16"
          >
            <div className="flex items-center gap-4 mb-6">
              <Target className="w-12 h-12 text-indigo-600" />
              <h2 className="text-4xl font-bold text-gray-900">Notre Mission</h2>
            </div>
            <p className="text-xl text-gray-700 leading-relaxed">
              Le AI Dev Club Community est une plateforme dédiée à réunir développeurs, chercheurs et
              passionnés d'intelligence artificielle. Nous croyons que l'apprentissage collaboratif et
              le partage des connaissances sont essentiels pour faire progresser le domaine de l'IA.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            <motion.div variants={item} className="bg-white rounded-2xl shadow-lg p-8">
              <Users className="w-12 h-12 text-indigo-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Communauté</h3>
              <p className="text-gray-600">
                Créer un environnement inclusif où chacun peut apprendre et grandir ensemble
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-2xl shadow-lg p-8">
              <Rocket className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                Encourager l'expérimentation et l'exploration de nouvelles technologies
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-2xl shadow-lg p-8">
              <Heart className="w-12 h-12 text-pink-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Passion</h3>
              <p className="text-gray-600">
                Cultiver l'enthousiasme et la curiosité pour l'intelligence artificielle
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-2xl shadow-lg p-8">
              <Award className="w-12 h-12 text-yellow-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">
                Promouvoir les meilleures pratiques et la qualité dans tous nos projets
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-2xl shadow-lg p-8">
              <Globe className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Diversité</h3>
              <p className="text-gray-600">
                Valoriser les différentes perspectives et expériences de notre communauté
              </p>
            </motion.div>

            <motion.div variants={item} className="bg-white rounded-2xl shadow-lg p-8">
              <Target className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Impact</h3>
              <p className="text-gray-600">
                Créer des solutions qui ont un impact positif sur le monde réel
              </p>
            </motion.div>
          </motion.div>

          {/* Story */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl shadow-xl p-12 text-white"
          >
            <h2 className="text-4xl font-bold mb-6">Notre Histoire</h2>
            <div className="space-y-4 text-lg text-gray-100">
              <p>
                Fondé en 2024, le AI Dev Club Community est né de la vision de créer un espace où
                les passionnés d'IA pourraient se rencontrer, apprendre et collaborer.
              </p>
              <p>
                Depuis nos débuts, nous avons organisé plus de 50 événements, rassemblé plus de 500
                membres actifs, et facilité la création de dizaines de projets innovants.
              </p>
              <p>
                Notre communauté continue de grandir, avec de nouveaux membres du monde entier qui
                partagent notre passion pour l'intelligence artificielle et son potentiel à
                transformer notre avenir.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
