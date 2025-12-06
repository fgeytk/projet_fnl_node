import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import des routes
import authRoutes from './routes/auth.js';
import companiesRoutes from './routes/companies.js';
import contactsRoutes from './routes/contacts.js';
import interactionsRoutes from './routes/interactions.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes - sans préfixe pour l'interface
app.use('/', authRoutes);
app.use('/companies', companiesRoutes);
app.use('/companies', contactsRoutes);
app.use('/companies', interactionsRoutes);

// Routes - avec préfixe /api (optionnel)
app.use('/api', authRoutes);
app.use('/api/companies', companiesRoutes);
app.use('/api/companies', contactsRoutes);
app.use('/api/companies', interactionsRoutes);

// Route de base
app.get('/', (req, res) => {
  res.json({ message: 'API ApplyTrack - Suivi de candidatures' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
