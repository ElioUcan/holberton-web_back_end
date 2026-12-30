import { uploadPhoto, createUser } from './utils.js';

export default function handleProfileSignup(){
  const photo = uploadPhoto().then((usr) => {
    console.log(usr.body);
  }).catch((err) => {
    console.log('signup system offline');
  })  
  const user = createUser().then((usr) => {
    console.log(usr.firstName,  usr.lastName);
  }).catch((err) => {
    console.log('signup system offline');
  })
}


handleProfileSignup();
