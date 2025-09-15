'use strict';

import logger from "../utils/logger.js";
import teamStore from "../models/team-store.js";
import { v4 as uuidv4 } from 'uuid';
import accounts from './accounts.js';

const dashboard = {
  createView(request, response) {
    logger.info('dashboard rendering');
    const loggedInUser = accounts.getCurrentUser(request);
    if (loggedInUser) {
    const viewData = {
      title: 'Formula 1 Dashboard',
      teams: teamStore.getUserTeams(loggedInUser.id),
      fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
      picture: loggedInUser.picture
    };
    logger.info('about to render' + viewData.teams);
    response.render('dashboard', viewData);
    }
    else response.redirect('/');
  },
  
  addTeam(request, response) {
    const loggedInUser = accounts.getCurrentUser(request);   
    const timestamp = new Date();
	
    const newTeam = {
      id: uuidv4(),
      userid: loggedInUser.id,
      title: request.body.title,
      years: [],
      date: timestamp,
      picture: request.files.picture,
    };
    
    teamStore.addTeam(newTeam, function() {
        response.redirect("/dashboard");
    });
},
  
  deleteTeam(request, response) {
    const teamId = request.params.id;
    logger.debug(`Deleting Team ${teamId}`);
    teamStore.removeTeam(teamId);
    response.redirect("/dashboard");
},
  
  updateTeam(request, response) {
    const teamId = request.params.id;
    logger.debug("updating team " + teamId);
    const updatedTeam = {
      id: teamId,
      title: request.body.title,
    };
    teamStore.editTeam(teamId, updatedTeam);
    response.redirect('/team/' + teamId);
}
};


export default dashboard;