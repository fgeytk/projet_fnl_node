# ApplyTrack API - Suivi de candidatures

API REST pour gérer vos candidatures à des offres de stage ou d'alternance.

## 🚀 Installation

### Option 1 : Avec Docker (recommandé) 🐳

**Prérequis :** Docker Desktop installé

```bash
# Démarrer l'API et la base de données
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les conteneurs
docker-compose down
```

L'API sera accessible sur `http://localhost:3000`
MySQL sera accessible sur `localhost:3306`

---

### Option 2 : Installation manuelle

#### 1. Installer les dépendances

```bash
npm install
```

#### 2. Configurer la base de données

Créez la base MySQL avec le fichier fourni :

```bash
mysql -u root -p < schema.sql
```

Ou dans MySQL Workbench/phpMyAdmin, importez `schema.sql`.

#### 3. Configuration

Copiez `.env.example` vers `.env` et modifiez si nécessaire :

```bash
copy .env.example .env
```

Éditez `.env` avec vos paramètres MySQL.

#### 4. Lancer le serveur

```bash
npm start
```

Le serveur démarre sur `http://localhost:3000`

---

## 📌 Routes disponibles

### **Authentification**

#### Inscription
```http
POST /api/register
Content-Type: application/json

{
  "username": "john",
  "password": "motdepasse123"
}
```

#### Connexion
```http
POST /api/login
Content-Type: application/json

{
  "username": "john",
  "password": "motdepasse123"
}
```

### **Entreprises**

#### Créer une entreprise
```http
POST /api/companies
Content-Type: application/json

{
  "name": "TechCorp",
  "address": "10 rue de la Paix",
  "city": "Paris",
  "postal_code": "75001",
  "user_id": 1
}
```

#### Lister toutes les entreprises
```http
GET /api/companies
```

#### Détails d'une entreprise
```http
GET /api/companies/1
```

#### Modifier une entreprise
```http
PUT /api/companies/1
Content-Type: application/json

{
  "name": "TechCorp SA",
  "address": "10 rue de la Paix",
  "city": "Paris",
  "postal_code": "75001"
}
```

#### Supprimer une entreprise
```http
DELETE /api/companies/1
```

---

### **Contacts**

#### Créer un contact
```http
POST /api/companies/1/contacts
Content-Type: application/json

{
  "first_name": "Marie",
  "last_name": "Dupont",
  "job_title": "RH Manager",
  "email": "marie.dupont@techcorp.com",
  "phone": "0612345678"
}
```

#### Lister les contacts d'une entreprise
```http
GET /api/companies/1/contacts
```

#### Supprimer un contact
```http
DELETE /api/companies/1/contacts/1
```

---

### **Interactions**

#### Créer une interaction
```http
POST /api/companies/1/interactions
Content-Type: application/json

{
  "date": "2025-12-06",
  "type": "email",
  "description": "Envoi de candidature spontanée"
}
```

Types possibles : `email`, `phone`, `meeting`, `application`, `other`

#### Lister les interactions d'une entreprise
```http
GET /api/companies/1/interactions
```

---

## 📁 Structure du projet

```
projet_fnl_node/
├── controllers/
│   ├── authController.js
│   ├── companiesController.js
│   ├── contactsController.js
│   └── interactionsController.js
├── database/
│   └── connection.js
├── routes/
│   ├── auth.js
│   ├── companies.js
│   ├── contacts.js
│   └── interactions.js
├── .dockerignore
├── .env
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── package.json
├── schema.sql
└── server.js
```

---

## 🧪 Tester avec curl

### Exemple complet

```bash
# 1. Inscription
curl -X POST http://localhost:3000/api/register -H "Content-Type: application/json" -d "{\"username\":\"test\",\"password\":\"test123\"}"

# 2. Connexion
curl -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d "{\"username\":\"test\",\"password\":\"test123\"}"

# 3. Créer une entreprise
curl -X POST http://localhost:3000/api/companies -H "Content-Type: application/json" -d "{\"name\":\"Google\",\"city\":\"Paris\",\"user_id\":1}"

# 4. Lister les entreprises
curl http://localhost:3000/api/companies
```

---

## ✅ Critères validés

- ✅ Connexion MySQL avec requêtes préparées
- ✅ Routes CRUD pour entreprises, contacts, interactions
- ✅ Architecture propre (routes/controllers/database)
- ✅ Gestion des erreurs (try/catch)
- ✅ Codes HTTP appropriés (201, 400, 404, 500)
- ✅ Authentification simple (inscription/connexion)
- ✅ Relations MySQL (FK, CASCADE)

---

## 🔧 Améliorations possibles (bonus)

- Ajouter JWT pour sécuriser les routes
- Pagination et filtres
- Validation avancée avec Joi
- Tests unitaires
- Déploiement

---

## 📝 Auteur

Projet réalisé dans le cadre du cours Node.js - ESGI
