'use strict';


import express from 'express';
const router = express.Router();

import logger from "./utils/logger.js";
import start from './controllers/start.js';
import dashboard from './controllers/dashboard.js';
import about from './controllers/about.js';
import team from './controllers/team.js';
import accounts from './controllers/accounts.js';

router.get('/start', start.createView);
router.get('/dashboard', dashboard.createView);
router.get('/about', about.createView);
router.get('/team/:id', team.createView);
router.post('/team/:id/addyear', team.addYear);
router.post('/dashboard/addteam', dashboard.addTeam);
router.get('/team/:id/deleteyear/:yearid', team.deleteYear);
router.get('/dashboard/deleteteam/:id', dashboard.deleteTeam);
router.get('/dashboard/updateteam/:id', dashboard.updateTeam);
router.post('/team/:id/updateyear/:yearid', team.updateYear);
router.get('/', accounts.index);
router.get('/login', accounts.login);
router.get('/signup', accounts.signup);
router.get('/logout', accounts.logout);
router.post('/register', accounts.register);
router.post('/authenticate', accounts.authenticate);

router.get('/error', (request, response, error) => response.status(404).end('Page not found.'));

export default router;