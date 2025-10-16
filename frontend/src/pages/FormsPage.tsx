import { useState, useEffect } from 'react';
import { ClipboardList, Plus, Eye, Trash2, Users, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface FormField {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

interface Form {
  id: string;
  title: string;
  description: string;
  created_at: string;
  closes_at: string | null;
  is_active: boolean;
  fields: FormField[];
  submission_count: number;
}

export function FormsPage() {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'closed'>('active');
  const [selectedForm, setSelectedForm] = useState<Form | null>(null);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/forms');
      const data = await response.json();
      setForms(data);
    } catch (error) {
      console.error('Error fetching forms:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredForms = forms.filter(form => {
    if (filter === 'active') return form.is_active;
    if (filter === 'closed') return !form.is_active;
    return true;
  });

  const handleSubmitForm = async (formId: string, data: Record<string, any>) => {
    try {
      const response = await fetch(`http://localhost:8000/api/forms/${formId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      });

      if (response.ok) {
        alert('Formulaire soumis avec succès!');
        setSelectedForm(null);
        fetchForms();
      } else {
        const error = await response.json();
        alert(error.detail || 'Erreur lors de la soumission');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Erreur lors de la soumission');
    }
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
            <ClipboardList className="w-16 h-16 text-purple-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Formulaires Dynamiques
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Créez et gérez des formulaires personnalisés pour votre communauté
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
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Tous ({forms.length})
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  filter === 'active'
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Actifs ({forms.filter(f => f.is_active).length})
              </button>
              <button
                onClick={() => setFilter('closed')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  filter === 'closed'
                    ? 'bg-gray-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Clôturés ({forms.filter(f => !f.is_active).length})
              </button>
            </div>

            {/* Create Form Button (Admin only) */}
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg">
              <Plus className="w-5 h-5" />
              Créer un formulaire
            </button>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Chargement des formulaires...</p>
          </div>
        )}

        {/* Forms Grid */}
        {!loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredForms.map((form, index) => (
              <motion.div
                key={form.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Form Card Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 flex-1">
                      {form.title}
                    </h3>
                    {form.is_active ? (
                      <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        <CheckCircle className="w-3 h-3" />
                        Actif
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        <XCircle className="w-3 h-3" />
                        Fermé
                      </span>
                    )}
                  </div>
                  
                  {form.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {form.description}
                    </p>
                  )}
                </div>

                {/* Form Card Body */}
                <div className="p-6 bg-gray-50">
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{form.submission_count} réponse{form.submission_count !== 1 ? 's' : ''}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-600">
                      <ClipboardList className="w-4 h-4" />
                      <span>{form.fields.length} champ{form.fields.length !== 1 ? 's' : ''}</span>
                    </div>
                    
                    {form.closes_at && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Clôture: {new Date(form.closes_at).toLocaleDateString('fr-FR')}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Form Card Actions */}
                <div className="p-6 bg-white border-t border-gray-100 flex gap-2">
                  <button
                    onClick={() => setSelectedForm(form)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    {form.is_active ? 'Remplir' : 'Voir'}
                  </button>
                  
                  <button className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredForms.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 bg-white rounded-2xl shadow-lg"
          >
            <ClipboardList className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun formulaire {filter !== 'all' && filter}
            </h3>
            <p className="text-gray-600">
              {filter === 'active'
                ? 'Il n\'y a pas de formulaires actifs'
                : filter === 'closed'
                ? 'Aucun formulaire clôturé'
                : 'Aucun formulaire disponible'}
            </p>
          </motion.div>
        )}
      </div>

      {/* Form Modal */}
      {selectedForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full my-8"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{selectedForm.title}</h3>
                {selectedForm.description && (
                  <p className="text-gray-600 mt-2">{selectedForm.description}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedForm(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data: Record<string, any> = {};
                selectedForm.fields.forEach(field => {
                  data[field.id] = formData.get(field.id);
                });
                handleSubmitForm(selectedForm.id, data);
              }}
              className="space-y-4"
            >
              {selectedForm.fields.map((field) => (
                <div key={field.id}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  
                  {field.type === 'textarea' ? (
                    <textarea
                      name={field.id}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      rows={4}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      name={field.id}
                      required={field.required}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">Sélectionnez...</option>
                      {field.options?.map((option, idx) => (
                        <option key={idx} value={option}>{option}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      name={field.id}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  )}
                </div>
              ))}

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={!selectedForm.is_active}
                  className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {selectedForm.is_active ? 'Soumettre' : 'Formulaire fermé'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedForm(null)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
