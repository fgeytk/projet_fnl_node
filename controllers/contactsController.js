import db from '../database/connection.js';

// Créer un contact
export const createContact = async (req, res) => {
  try {
    const { companyId } = req.params;
    const { first_name, last_name, job_title, email, phone } = req.body;

    if (!first_name || !last_name) {
      return res.status(400).json({ error: 'Prénom et nom requis' });
    }

    const [result] = await db.query(
      'INSERT INTO contacts (company_id, first_name, last_name, job_title, email, phone) VALUES (?, ?, ?, ?, ?, ?)',
      [companyId, first_name, last_name, job_title, email, phone]
    );

    res.status(201).json({
      message: 'Contact créé',
      contactId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Lister les contacts d'une entreprise
export const getContactsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;

    const [contacts] = await db.query(
      'SELECT * FROM contacts WHERE company_id = ?',
      [companyId]
    );

    res.json(contacts);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer un contact
export const deleteContact = async (req, res) => {
  try {
    const { companyId, contactId } = req.params;

    const [result] = await db.query(
      'DELETE FROM contacts WHERE id = ? AND company_id = ?',
      [contactId, companyId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Contact non trouvé' });
    }

    res.json({ message: 'Contact supprimé' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
