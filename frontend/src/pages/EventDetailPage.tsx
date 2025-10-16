import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowLeft, CheckCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import QRCode from 'qrcode.react';
import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  max_attendees: number;
}

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isRegistered, setIsRegistered] = useState(false);

  const { data: event, isLoading } = useQuery<Event>({
    queryKey: ['event', id],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/api/events/${id}`);
      return res.json();
    },
  });

  const handleRegister = () => {
    // TODO: Implement registration API call
    setIsRegistered(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Événement introuvable</h2>
          <Link to="/events" className="text-indigo-600 hover:text-indigo-700">
            Retour aux événements
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour aux événements
        </Link>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-white mb-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <h1 className="text-5xl font-bold mb-4">{event.title}</h1>
            <div className="flex flex-wrap gap-6 text-lg">
              <div className="flex items-center gap-2">
                <Calendar className="w-6 h-6" />
                <span>{format(new Date(event.event_date), 'dd MMMM yyyy, HH:mm')}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-6 h-6" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-6 h-6" />
                <span>{event.max_attendees} places</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">À propos de cet événement</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {event.description}
              </p>

              <div className="border-t pt-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Détails</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-6 h-6 text-indigo-600 mt-1" />
                    <div>
                      <div className="font-semibold text-gray-900">Date et heure</div>
                      <div className="text-gray-600">
                        {format(new Date(event.event_date), "EEEE dd MMMM yyyy 'à' HH:mm")}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-purple-600 mt-1" />
                    <div>
                      <div className="font-semibold text-gray-900">Lieu</div>
                      <div className="text-gray-600">{event.location}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-pink-600 mt-1" />
                    <div>
                      <div className="font-semibold text-gray-900">Capacité</div>
                      <div className="text-gray-600">{event.max_attendees} participants maximum</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-4">
              {!isRegistered ? (
                <>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-gray-900 mb-2">Gratuit</div>
                    <div className="text-gray-600">Inscription requise</div>
                  </div>
                  
                  <button
                    onClick={handleRegister}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-shadow mb-4"
                  >
                    S'inscrire maintenant
                  </button>
                  
                  <div className="text-center text-sm text-gray-500">
                    Plus que {event.max_attendees} places disponibles
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <div className="bg-green-50 rounded-2xl p-6 mb-6">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Inscription confirmée!
                    </h3>
                    <p className="text-gray-600">
                      Vous recevrez un email de confirmation avec tous les détails.
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Votre Badge QR</h4>
                    <div className="bg-white p-4 rounded-xl inline-block">
                      <QRCode value={`event-${event.id}-registration`} size={200} />
                    </div>
                    <p className="text-sm text-gray-600 mt-4">
                      Présentez ce code QR à l'entrée de l'événement
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
