
import  express  from 'express';
import { createSpeaker, getSpeakers } from '../Controller/speaker.controller.js';


const router = express.Router();
router.post('/',createSpeaker);
router.get('/',getSpeakers);
export default router;