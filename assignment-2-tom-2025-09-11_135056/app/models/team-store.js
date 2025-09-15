'use strict';

import logger from '../utils/logger.js';
import JsonStore from './json-store.js';
import cloudinary from 'cloudinary';
import { createRequire } from "module";

const require = createRequire(import.meta.url);

try {
  const env = require("../.data/.env.json");
  cloudinary.config(env.cloudinary);
}
catch(e) {
  logger.info('You must provide a Cloudinary credentials file - see README.md');
  process.exit(1);
}

const teamStore = {

  store: new JsonStore('./models/team-store.json', { teamCollection: [] }),
  collection: 'teamCollection',
  array: 'years',
//you need to have two functions here, one to get a single playlist 
  //and a second to get all playlists so I added in the getAllPlaylists() functin
  //the error said no such function so that means you were missing it or had named it wrong
  
    getAllTeams() {
    return this.store.findAll(this.collection);
  },
  getTeam(id) {
    return this.store.findOneBy(this.collection, (team => team.id === id));
},
  addYear(id, years) {
    this.store.addItem(this.collection, id, this.array, years);
},
 async addTeam(team, response) {
  function uploader(){
    return new Promise(function(resolve, reject) {  
      cloudinary.uploader.upload(team.picture.tempFilePath,function(result,err){
        if(err){console.log(err);}
        resolve(result);
      });
    });
  }
  let result = await uploader();
  logger.info('cloudinary result', result);
  team.picture = result.url;

  this.store.addCollection(this.collection, team);
  response();
},
  removeYear(id, yearId) {
    this.store.removeItem(this.collection, id, this.array, yearId);
},
  removeTeam(id) {
    const team = this.getTeam(id);
    this.store.removeCollection(this.collection, team);
},
  editYear(id, yearId, updatedYear) {
    this.store.editItem(this.collection, id, yearId, this.array, updatedYear);
},
  editTeam(id, updatedTeam) {
    this.store.editItem(this.collection, id, updatedTeam);
},
  getUserTeams(userid) {
  return this.store.findBy(this.collection, (team => team.userid === userid));
},
};

export default teamStore;