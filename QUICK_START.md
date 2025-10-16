# 🚀 Guide de Démarrage Rapide - AI Dev Club Community

## ⚡ Démarrage en 3 Minutes

### Prérequis
- ✅ Docker Desktop installé et en cours d'exécution
- ✅ Node.js 18+ installé
- ✅ Python 3.11+ installé

### 1️⃣ Base de Données (Déjà active)

```powershell
# Vérifier que le conteneur PostgreSQL est actif
docker ps | Select-String "ai_dev_club_db"

# Si non actif, démarrer:
docker start ai_dev_club_db
```

### 2️⃣ Backend FastAPI

```powershell
# Terminal 1 - Démarrer le backend
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Vous devriez voir:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

✅ **Tester**: http://localhost:8000/docs

### 3️⃣ Frontend React

```powershell
# Terminal 2 - Démarrer le frontend
cd frontend
npm run dev
```

Vous devriez voir:
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:5173/
```

✅ **Tester**: http://localhost:5173

---

## 🎯 URLs Importantes

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:5173 | Application React |
| **Accueil** | http://localhost:5173/ | Page d'accueil |
| **Événements** | http://localhost:5173/events | Liste des événements |
| **Sondages** | http://localhost:5173/polls | Système de sondages ✨ |
| **Formulaires** | http://localhost:5173/forms | Formulaires dynamiques ✨ |
| **Admin** | http://localhost:5173/admin | Panel admin ✨ |
| **Backend API** | http://localhost:8000 | API FastAPI |
| **API Docs (Swagger)** | http://localhost:8000/docs | Documentation interactive |
| **ReDoc** | http://localhost:8000/redoc | Documentation alternative |

---

## 🧪 Tester les Nouvelles Fonctionnalités

### 1. Sondages (http://localhost:5173/polls)
```
✅ Voir 3 sondages de démonstration
✅ Voter sur un sondage
✅ Voir les résultats en temps réel
✅ Filtrer par statut (Actifs/Clôturés)
```

### 2. Formulaires (http://localhost:5173/forms)
```
✅ Voir 3 formulaires disponibles:
   - Feedback Événement
   - Inscription Workshop IA
   - Proposition de Projet
✅ Remplir et soumettre un formulaire
✅ Voir les compteurs de soumissions
```

### 3. Panel Admin (http://localhost:5173/admin)
```
✅ Statistiques en temps réel
✅ 6 cartes de métriques
✅ Actions rapides
✅ Activité récente
✅ Navigation par onglets
```

---

## 📊 Données de Démonstration Disponibles

### Badges (8)
- Early Adopter
- Event Organizer
- Community Leader
- AI Enthusiast
- Top Contributor
- Networking Pro
- Workshop Master
- Problem Solver

### Sondages (3)
1. **Quel sujet pour le prochain workshop?**
   - Machine Learning
   - IA Générative
   - Computer Vision
   - NLP

2. **Meilleur jour pour les meetups?**
   - Lundi soir
   - Mercredi soir
   - Samedi après-midi

3. **Format préféré pour les événements?**
   - En présentiel
   - En ligne
   - Hybride

### Formulaires (3)
1. **Feedback Événement**
   - 4 champs (rating, favorite part, improvements, recommendation)

2. **Inscription Workshop IA**
   - 5 champs (nom, email, niveau, intérêts, laptop)

3. **Proposition de Projet**
   - 6 champs (nom projet, description, tech stack, team size, durée, GitHub)

---

## 🔧 Commandes Utiles

### Backend
```powershell
# Voir les migrations
cd backend
alembic current

# Créer une nouvelle migration
alembic revision --autogenerate -m "description"

# Appliquer les migrations
alembic upgrade head

# Recharger les données
python seed_data.py      # Badges + Sondages
python seed_forms.py     # Formulaires
```

### Frontend
```powershell
cd frontend

# Installer les dépendances
npm install

# Démarrer en dev
npm run dev

# Build production
npm run build

# Preview production
npm run preview
```

### Base de Données
```powershell
# Se connecter à PostgreSQL
docker exec -it ai_dev_club_db psql -U postgres -d ai_dev_club

# Lister les tables
\dt

# Voir les sondages
SELECT id, title, is_active FROM polls;

# Voir les formulaires
SELECT id, title, is_active FROM forms;

# Quitter
\q
```

---

## 🐛 Dépannage Rapide

### Backend ne démarre pas
```powershell
# Vérifier que PostgreSQL est actif
docker ps | Select-String "ai_dev_club_db"

# Vérifier les variables d'environnement
cat backend\.env

# Doit contenir:
DATABASE_URL=postgresql://postgres:password@localhost:5433/ai_dev_club
```

### Frontend ne se connecte pas au backend
```powershell
# Vérifier que le backend est en cours d'exécution
curl http://localhost:8000/api/health

# Vérifier les variables d'environnement frontend
cat frontend\.env

# Doit contenir:
VITE_API_URL=http://localhost:8000
```

### Erreur CORS
```powershell
# Vérifier la config CORS dans backend/app/core/config.py
# Doit inclure: http://localhost:5173
```

### Migration échoue
```powershell
cd backend

# Revenir à la version précédente
alembic downgrade -1

# Réappliquer
alembic upgrade head
```

---

## 📈 Endpoints API Disponibles

### Sondages (`/api/polls`)
- `GET /api/polls` - Liste tous les sondages
- `GET /api/polls/{id}` - Détails d'un sondage
- `POST /api/polls/{id}/vote` - Voter

### Formulaires (`/api/forms`)
- `GET /api/forms` - Liste tous les formulaires
- `GET /api/forms/{id}` - Détails d'un formulaire
- `POST /api/forms/{id}/submit` - Soumettre une réponse

### Badges (`/api/badges`)
- `GET /api/badges` - Liste tous les badges
- `GET /api/badges/user/{user_id}` - Badges d'un utilisateur

### Événements (`/api/events`)
- `GET /api/events` - Liste tous les événements
- `GET /api/events/{id}` - Détails d'un événement

### Inscriptions (`/api/registrations`)
- `POST /api/registrations` - S'inscrire à un événement
- `POST /api/registrations/checkin` - Check-in avec QR code

---

## ✨ Prochaines Étapes

1. **Tester toutes les pages** ✅
2. **Voter sur les sondages** ✅
3. **Soumettre un formulaire** ✅
4. **Explorer le panel admin** ✅
5. **Consulter la doc API** ✅

---

## 📞 Support

- **Documentation complète**: `IMPLEMENTATION_SUMMARY.md`
- **Nouvelles fonctionnalités**: `backend/README_NEW_FEATURES.md`
- **API Interactive**: http://localhost:8000/docs

---

**🎉 Bon développement!**
