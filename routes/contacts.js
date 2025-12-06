import express from 'express';
import {
  createContact,
  getContactsByCompany,
  deleteContact
} from '../controllers/contactsController.js';

const router = express.Router();

router.post('/:companyId/contacts', createContact);
router.get('/:companyId/contacts', getContactsByCompany);
router.delete('/:companyId/contacts/:contactId', deleteContact);

export default router;
