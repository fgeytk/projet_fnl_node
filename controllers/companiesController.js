import db from '../database/connection.js';

// Créer une entreprise
export const createCompany = async (req, res) => {
  try {
    const { name, address, city, postal_code, user_id } = req.body;

    if (!name || !user_id) {
      return res.status(400).json({ error: 'Name et user_id requis' });
    }

    const [result] = await db.query(
      'INSERT INTO companies (name, address, city, postal_code, user_id) VALUES (?, ?, ?, ?, ?)',
      [name, address, city, postal_code, user_id]
    );

    res.status(201).json({
      message: 'Entreprise créée',
      companyId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Lister toutes les entreprises (filtrées par user si token fourni)
export const getAllCompanies = async (req, res) => {
  try {
    const token = req.headers['x-api-key']; // L'interface envoie le token ici
    
    let query = 'SELECT * FROM companies';
    let params = [];
    
    if (token) {
      query += ' WHERE user_id = ?';
      params.push(token); // token = userId
    }
    
    query += ' ORDER BY created_at DESC';
    
    const [companies] = await db.query(query, params);
    res.json(companies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Détails d'une entreprise
export const getCompanyById = async (req, res) => {
  try {
    const { id } = req.params;

    const [companies] = await db.query('SELECT * FROM companies WHERE id = ?', [id]);

    if (companies.length === 0) {
      return res.status(404).json({ error: 'Entreprise non trouvée' });
    }

    res.json(companies[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Modifier une entreprise
export const updateCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, city, postal_code } = req.body;

    const [result] = await db.query(
      'UPDATE companies SET name = ?, address = ?, city = ?, postal_code = ? WHERE id = ?',
      [name, address, city, postal_code, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Entreprise non trouvée' });
    }

    res.json({ message: 'Entreprise mise à jour' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer une entreprise
export const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query('DELETE FROM companies WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Entreprise non trouvée' });
    }

    res.json({ message: 'Entreprise supprimée' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
