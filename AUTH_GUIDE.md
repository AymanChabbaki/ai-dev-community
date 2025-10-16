# 🔐 Guide d'Authentification

## Système d'Authentification Implémenté

### ✅ Fonctionnalités

1. **Contexte d'Authentification Global** (`AuthContext`)
   - Gestion de l'état de connexion
   - Stockage dans localStorage
   - Auto-login au démarrage

2. **Header Dynamique**
   - Affichage conditionnel selon l'état de connexion
   - Bouton de déconnexion
   - Lien vers Dashboard/Profil quand connecté

3. **Pages d'Authentification**
   - `/login` - Connexion
   - `/register` - Inscription

---

## 🧪 Tester l'Authentification

### Option 1: Utiliser un Compte Existant

**Email:** john@example.com  
**Password:** password123

### Option 2: Créer un Nouveau Compte

1. Allez sur http://localhost:5173/register
2. Remplissez le formulaire:
   - Nom complet: Votre nom
   - Nom d'utilisateur: votre_username
   - Email: votre@email.com
   - Mot de passe: min 6 caractères
3. Cliquez sur "Créer Mon Compte"
4. Vous serez automatiquement redirigé vers `/dashboard`

---

## 🎯 Workflow d'Authentification

### 1. Connexion

```
1. Utilisateur va sur /login
2. Entre email + password
3. AuthContext.login() appelé
4. Requête POST /api/auth/login
5. Token JWT reçu
6. Token + user sauvegardés dans localStorage
7. État global mis à jour
8. Header se met à jour automatiquement
9. Redirection vers /dashboard
```

### 2. Déconnexion

```
1. Utilisateur clique sur "Déconnexion" dans le Header
2. AuthContext.logout() appelé
3. Token + user supprimés du localStorage
4. État global réinitialisé
5. Header affiche "Connexion" / "S'inscrire"
6. Redirection vers /
```

### 3. Persistance de Session

```
1. Utilisateur rafraîchit la page
2. AuthContext vérifie localStorage au démarrage
3. Si token existe, utilisateur reste connecté
4. Header affiche l'état connecté
```

---

## 📝 Changements dans le Header

### Avant Connexion
```
┌─────────────────────────────────────┐
│  🏠 Accueil  📅 Événements  ℹ️ Info │
│                 🔐 Connexion  📝 S'inscrire │
└─────────────────────────────────────┘
```

### Après Connexion
```
┌─────────────────────────────────────┐
│  🏠 Accueil  📅 Événements  ℹ️ Info │
│  🔔  📊 Dashboard  👤 username  🚪 Déconnexion │
└─────────────────────────────────────┘
```

---

## 🔧 Structure du Code

### 1. AuthContext (`src/contexts/AuthContext.tsx`)
```typescript
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (...) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
```

### 2. Header Mis à Jour (`src/components/Header.tsx`)
```typescript
const { user, logout } = useAuth();

{user ? (
  // Afficher: Dashboard, Profil, Déconnexion
) : (
  // Afficher: Connexion, S'inscrire
)}
```

### 3. LoginPage (`src/pages/LoginPage.tsx`)
```typescript
const { login } = useAuth();

const onSubmit = async (data) => {
  await login(data.email, data.password);
  navigate('/dashboard');
};
```

---

## 🐛 Débogage

### Vérifier l'État d'Authentification

Ouvrez la console du navigateur:
```javascript
// Vérifier le token
localStorage.getItem('token')

// Vérifier les données utilisateur
JSON.parse(localStorage.getItem('user'))
```

### Réinitialiser l'Authentification

Si vous rencontrez des problèmes:
```javascript
localStorage.removeItem('token');
localStorage.removeItem('user');
location.reload();
```

---

## 🎉 Test Complet

### Étapes de Test

1. **Test de Connexion**
   - ✅ Aller sur `/login`
   - ✅ Entrer `john@example.com` / `password123`
   - ✅ Cliquer "Se connecter"
   - ✅ Vérifier que le Header change
   - ✅ Vérifier la redirection vers `/dashboard`

2. **Test de Navigation**
   - ✅ Cliquer sur "Dashboard" dans le header
   - ✅ Cliquer sur le nom d'utilisateur (Profil)
   - ✅ Vérifier que les pages se chargent

3. **Test de Déconnexion**
   - ✅ Cliquer sur "Déconnexion"
   - ✅ Vérifier que le Header revient à l'état non connecté
   - ✅ Vérifier la redirection vers `/`

4. **Test de Persistance**
   - ✅ Se connecter
   - ✅ Rafraîchir la page (F5)
   - ✅ Vérifier que l'utilisateur est toujours connecté

5. **Test d'Inscription**
   - ✅ Aller sur `/register`
   - ✅ Remplir le formulaire
   - ✅ Créer un compte
   - ✅ Vérifier la connexion automatique

---

## 🚀 Prochaines Étapes

### Améliorations Futures

1. **Protection des Routes**
   - Créer un composant `ProtectedRoute`
   - Rediriger vers `/login` si non connecté

2. **Refresh Token**
   - Implémenter le renouvellement automatique du token
   - Gérer l'expiration du JWT

3. **Profil Utilisateur**
   - Récupérer les infos utilisateur depuis l'API
   - Afficher l'avatar
   - Mettre à jour le profil

4. **Roles et Permissions**
   - Ajouter le rôle dans le token JWT
   - Afficher/masquer certaines fonctionnalités selon le rôle
   - Route `/admin` protégée

---

## 💡 Utilisation du AuthContext

Dans n'importe quel composant:

```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, token, login, logout, isLoading } = useAuth();

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  if (!user) {
    return <div>Vous devez être connecté</div>;
  }

  return (
    <div>
      <h1>Bienvenue {user.username}!</h1>
      <button onClick={logout}>Se déconnecter</button>
    </div>
  );
}
```

---

**🎊 Votre système d'authentification est maintenant complètement fonctionnel!**
