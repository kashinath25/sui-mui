import express from 'express';
import { exampleController } from '../controllers';

const router = express.Router();

// Define your API routes here
router.get('/example', exampleController);

export default router;