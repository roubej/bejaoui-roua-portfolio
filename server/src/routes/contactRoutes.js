import express from 'express';
import * as contactController from '../controllers/contactController.js';

const router = express.Router();

router.post('/', contactController.submitContact);
router.get('/', contactController.getContactMessages);

export default router;
