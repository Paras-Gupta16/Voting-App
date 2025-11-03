import express from 'express';
import  {newRegistration,getAllVoters,getPollBooths,vote,pollRegistration}  
from '../controller/voterController.js';

const router = express.Router();



router.post('/addCandidate',  newRegistration);
router.get('/getAllVoters', getAllVoters);
router.get('/getPollBooths', getPollBooths);
router.post('/vote', vote);
router.post('/pollRegistration',pollRegistration);


export default router;