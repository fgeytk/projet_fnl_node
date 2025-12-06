import db from '../database/connection.js';

// Créer une interaction
export const createInteraction = async (req, res) => {
  try {
    const { companyId } = req.params;
    const { date, type, description } = req.body;

    if (!date || !type) {
      return res.status(400).json({ error: 'Date et type requis' });
    }

    const [result] = await db.query(
      'INSERT INTO interactions (company_id, date, type, description) VALUES (?, ?, ?, ?)',
      [companyId, date, type, description]
    );

    res.status(201).json({
      message: 'Interaction créée',
      interactionId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Lister les interactions d'une entreprise
export const getInteractionsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;

    const [interactions] = await db.query(
      'SELECT * FROM interactions WHERE company_id = ? ORDER BY date DESC',
      [companyId]
    );

    res.json(interactions);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
