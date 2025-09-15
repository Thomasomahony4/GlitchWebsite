'use strict';
import logger from "../utils/logger.js";
import teamStore from '../models/team-store.js';
import accounts from './accounts.js';

const about = {
  createView(request, response) {
    const loggedInUser = accounts.getCurrentUser(request);
    const teams = teamStore.getUserTeams(loggedInUser.id);
    const allTeams = teamStore.getAllTeams();
    logger.info("About page loading!");
    
    let numTeams = teams.length;

let numYears = 0;

for (let item of teams) {
    numYears += item.years.length;
}
    
let currentLargest = 0;
let LargestName = "";
let tempNumber = 0;

for(let item of teams){
  tempNumber = item.years.length
  if(tempNumber > currentLargest){
    LargestName = item.title
    currentLargest = item.years.length
  }
}
    
let currentSmallest = 200;
let SmallestName = "";
let tempNumber2 = 0;

for(let item of teams){
  tempNumber2 = item.years.length
  if(tempNumber2 < currentSmallest){
    SmallestName = item.title
    currentSmallest = item.years.length
  }
}
    
let AvgNumYears = Math.round((numYears/numTeams)*100)/100;
    
  
      let numAllTeams = allTeams.length;

let numAllYears = 0;

for (let item of allTeams) {
    numAllYears += item.years.length;
}
    
let totalCurrentLargest = 0;
let totalLargestName = "";
let totalTempNumber = 0;

for(let item of allTeams){
  totalTempNumber = item.years.length
  if(totalTempNumber > totalCurrentLargest){
    totalLargestName = item.title
    totalCurrentLargest = item.years.length
  }
}
    
let totalCurrentSmallest = 200;
let totalSmallestName = "";
let totalTempNumber2 = 0;

for(let item of allTeams){
  totalTempNumber2 = item.years.length
  if(tempNumber2 < totalCurrentSmallest){
    totalSmallestName = item.title
    totalCurrentSmallest = item.years.length
  }
}
    
let totalAvgNumYears = Math.round((numAllYears/numAllTeams)*100)/100;
    
    if (loggedInUser) {
      const viewData = {
        title: 'About the Formula 1 App',
        fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
        displayNumTeams: numTeams,
        displayNumYears: numYears,
    displayAvgNumYears: AvgNumYears,
    displayCurrentLargest: currentLargest,
    displayLargestName: LargestName,
    displayCurrentSmallest: currentSmallest,
    displaySmallestName: SmallestName,
        displayAllNumTeams: numAllTeams,
        displayAllNumYears: numAllYears,
    displayTotalAvgNumYears: totalAvgNumYears,
    displayTotalCurrentLargest: totalCurrentLargest,
    displayTotalLargestName: totalLargestName,
    displayTotalCurrentSmallest: totalCurrentSmallest,
    displayTotalSmallestName: totalSmallestName
        
      };
      response.render('about', viewData);
    }
    else response.redirect('/');    
},
  
};

export default about;