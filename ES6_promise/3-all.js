import { uploadPhoto, createUser } from './utils.js';

export default function handleProfileSignup(){
  let a = '';
  Promise.all([uploadPhoto(), createUser()]).then((values) => {
    console.log(values[0].body,values[1].firstName, values[1].lastName);
    
  }).catch((err) => console.log('Signup system offline'))
}




handleProfileSignup();
