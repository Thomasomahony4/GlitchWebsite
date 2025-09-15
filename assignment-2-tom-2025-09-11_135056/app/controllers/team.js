'use strict';

import logger from '../utils/logger.js';
import teamStore from '../models/team-store.js';
import { v4 as uuidv4 } from 'uuid';
import accounts from './accounts.js';

const team = {
  createView(request, response) {
    const teamId = request.params.id;
    const loggedInUser = accounts.getCurrentUser(request);
    logger.debug('Team id = ' + teamId);
    
    const viewData = {
      title: 'Team',
      singleTeam: teamStore.getTeam(teamId),
      fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
    };

    response.render('team', viewData);
},

addYear(request, response) {
    const teamId = request.params.id;
    const team = teamStore.getTeam(teamId);
    const newYear = {
      yearId: uuidv4(),
      title: request.body.title,
      Country_of_Origin: request.body.Country_of_Origin,
      Year: request.body.Year,
      Races_Won: request.body.Races_Won,
      World_Driver_Champions: request.body.World_Driver_Champions,
      World_Constructor_Champions: request.body.World_Constructor_Champions
    };
    teamStore.addYear(teamId, newYear);
    response.redirect('/team/' + teamId);
},
  
  deleteYear(request, response) {
    const teamId = request.params.id;
    const yearId = request.params.yearid;
    logger.debug(`Deleting Year  $(yearId} from Team ${teamId}`);
    teamStore.removeYear(teamId, yearId);
    response.redirect('/team/' + teamId);
},
  updateYear(request, response) {
    const teamId = request.params.id;
    const yearId = request.params.yearid;
    logger.debug("updating year " + yearId);
    const updatedYear = {
      id: yearId,
      title: request.body.title,
      Country_of_Origin: request.body.Country_of_Origin,
      Year: request.body.Year,
      Races_Won: request.body.duration,
      World_Driver_Champions: request.body.World_Driver_Champions,
      World_Constructor_Champions: request.body.World_Constructor_Champions
    };
    teamStore.editYear(teamId, yearId, updatedYear);
    response.redirect('/team/' + teamId);
}
};

export default team;