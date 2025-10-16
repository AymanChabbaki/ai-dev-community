# 🚀 AI Dev Club Backend API

FastAPI backend pour la plateforme AI Dev Club Community.

## 📋 Nouvelles Fonctionnalités Implémentées

### 🎖️ Système de Badges
- **CRUD complet** pour les badges
- Attribution de badges aux utilisateurs
- Affichage des badges par utilisateur
- 8 badges prédéfinis dans les données de démonstration

**Endpoints:**
- `GET /api/badges` - Liste tous les badges
- `GET /api/badges/{badge_id}` - Détails d'un badge
- `POST /api/badges` - Créer un badge (admin)
- `PUT /api/badges/{badge_id}` - Modifier un badge (admin)
- `DELETE /api/badges/{badge_id}` - Supprimer un badge (admin)
- `GET /api/badges/user/{user_id}` - Badges d'un utilisateur
- `POST /api/badges/award/{user_id}/{badge_id}` - Attribuer un badge

### 📝 Inscriptions aux Événements avec QR Code
- **Inscription** aux événements avec génération automatique de QR code unique
- **Check-in** via scan de QR code
- **Gestion** des inscriptions par événement et par utilisateur
- Vérification de capacité automatique

**Endpoints:**
- `POST /api/registrations` - S'inscrire à un événement (génère un QR code)
- `GET /api/registrations/event/{event_id}` - Inscriptions d'un événement
- `GET /api/registrations/user/{user_id}` - Inscriptions d'un utilisateur
- `POST /api/registrations/checkin` - Check-in avec QR code
- `DELETE /api/registrations/{registration_id}` - Annuler une inscription

### 📊 Système de Sondages
- **Création** de sondages avec options multiples
- **Vote** avec vérification d'unicité
- **Clôture** automatique par date ou manuelle
- Comptage en temps réel des votes

**Endpoints:**
- `GET /api/polls` - Liste tous les sondages
- `GET /api/polls/{poll_id}` - Détails d'un sondage
- `POST /api/polls` - Créer un sondage
- `POST /api/polls/{poll_id}/vote` - Voter
- `PUT /api/polls/{poll_id}/close` - Clore un sondage
- `DELETE /api/polls/{poll_id}` - Supprimer un sondage

## 🗄️ Nouvelles Tables de Base de Données

```sql
-- Badges
badges (id, name, description, icon, color, criteria, is_active, created_at)
user_badges (id, user_id, badge_id, earned_at, is_visible)

-- Inscriptions
event_registrations (id, event_id, user_id, qr_code, registered_at, checked_in, checked_in_at, notes)

-- Sondages
polls (id, title, description, created_by, created_at, closes_at, is_active)
poll_options (id, poll_id, option_text, votes_count)
poll_votes (id, poll_id, option_id, user_id, voted_at)
```

## 🚀 Migration de la Base de Données

### Option 1: Migration Alembic (Recommandé)
```bash
cd backend
alembic upgrade head
```

### Option 2: Recréer la base de données
```bash
# Arrêter les conteneurs
docker compose down

# Supprimer le volume de la base de données
docker volume rm ai-dev-community_postgres_data

# Redémarrer
docker compose up db -d

# Exécuter les migrations
cd backend
alembic upgrade head
```

## 🌱 Données de Démonstration

Populer la base de données avec des badges et sondages initiaux:

```bash
cd backend
python seed_data.py
```

Ceci créera:
- **8 badges** prédéfinis (Early Adopter, Event Organizer, etc.)
- **3 sondages** de démonstration avec options

## 🔧 Configuration Locale

### Fichier `.env` requis:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5433/ai_dev_club
JWT_SECRET=supersecret-change-in-production
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

## 📖 Documentation API

Démarrez le serveur et accédez à:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🧪 Tester les Nouvelles API

### 1. Créer un Badge
```bash
curl -X POST "http://localhost:8000/api/badges" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Badge",
    "description": "Badge de test",
    "icon": "Award",
    "color": "from-blue-500 to-purple-500"
  }'
```

### 2. S'inscrire à un Événement
```bash
curl -X POST "http://localhost:8000/api/registrations" \
  -H "Content-Type: application/json" \
  -d '{
    "event_id": "YOUR_EVENT_ID"
  }'
```

### 3. Créer un Sondage
```bash
curl -X POST "http://localhost:8000/api/polls" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Question test?",
    "description": "Description du sondage",
    "options": [
      {"option_text": "Option 1"},
      {"option_text": "Option 2"},
      {"option_text": "Option 3"}
    ]
  }'
```

### 4. Voter sur un Sondage
```bash
curl -X POST "http://localhost:8000/api/polls/POLL_ID/vote" \
  -H "Content-Type: application/json" \
  -d '{
    "option_id": "OPTION_ID"
  }'
```

## 📝 Notes Importantes

### TODO: Authentification
Actuellement, les endpoints utilisent un `user_id` factice pour les tests. Il faudra:
1. Implémenter la vérification JWT complète
2. Extraire le `user_id` du token JWT
3. Vérifier les permissions (admin vs utilisateur normal)

### TODO: Permissions
- Les endpoints admin (création de badges, etc.) doivent vérifier le rôle
- Ajouter un champ `role` dans le modèle User
- Implémenter un middleware de vérification des permissions

### TODO: Validation
- Ajouter des validations plus strictes sur les QR codes
- Vérifier les dates de sondages
- Limiter le nombre de votes par utilisateur

## 🔗 Intégration Frontend

Le frontend peut maintenant utiliser ces endpoints pour:
1. Afficher les badges disponibles et ceux de l'utilisateur
2. Générer des QR codes lors de l'inscription à un événement
3. Scanner les QR codes pour le check-in
4. Créer et voter sur des sondages

Exemple d'appel depuis React:
```typescript
// Inscription à un événement
const response = await fetch('http://localhost:8000/api/registrations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ event_id: eventId })
});
const registration = await response.json();
// registration.qr_code contient le code QR unique
```

## 🎯 Prochaines Étapes

1. ✅ Migrer la base de données
2. ✅ Seeder les données initiales
3. ⏳ Implémenter l'authentification JWT complète
4. ⏳ Ajouter les permissions admin
5. ⏳ Créer des tests unitaires
6. ⏳ Documenter les schémas de réponse
7. ⏳ Implémenter le système de notifications
8. ⏳ Ajouter l'export CSV des données
