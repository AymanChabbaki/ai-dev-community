import { QrCode, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function ScannerPage() {
  const [scannedCode, setScannedCode] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <QrCode className="w-20 h-20 mx-auto text-indigo-600 mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Scanner QR Code</h1>
            <p className="text-xl text-gray-600">
              Scannez les QR codes pour le check-in aux événements
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <div className="bg-gray-900 rounded-2xl aspect-video flex items-center justify-center mb-8">
              <div className="text-center text-white">
                <QrCode className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Caméra QR Scanner</p>
                <p className="text-sm text-gray-400 mt-2">
                  Fonctionnalité en cours de développement
                </p>
              </div>
            </div>

            {scannedCode ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-xl p-6 text-center"
              >
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Check-in Réussi!
                </h3>
                <p className="text-gray-600">Code: {scannedCode}</p>
              </motion.div>
            ) : (
              <div className="text-center">
                <button
                  onClick={() => setScannedCode('EVENT-123-USER-456')}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-shadow"
                >
                  Démarrer le Scanner
                </button>
                <p className="text-sm text-gray-500 mt-4">
                  Autorisez l'accès à la caméra pour scanner les QR codes
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 bg-blue-50 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-2">Comment ça marche?</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Autorisez l'accès à la caméra de votre appareil</li>
              <li>Positionnez le QR code du participant dans le cadre</li>
              <li>Le système enregistrera automatiquement la présence</li>
              <li>Une confirmation s'affichera à l'écran</li>
            </ol>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
