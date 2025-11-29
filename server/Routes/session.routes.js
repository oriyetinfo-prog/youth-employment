
import  express  from 'express';
import { createSession, getSessions } from '../Controller/session.controller.js';



const router = express.Router();
router.post('/',createSession);
router.get('/',getSessions);
export default router;

