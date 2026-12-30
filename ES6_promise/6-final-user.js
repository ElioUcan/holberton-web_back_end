import signUpUser from './4-user-promise.js';
import uploadPhoto from './5-photo-reject.js';

export default function handleProfileSignup(fristName, lastName, fileName){
  return Promise.allSettled([signUpUser(fristName, lastName), uploadPhoto(fileName)]).then((values) => {
    return values;
  })
}

console.log(handleProfileSignup("Bob", "Dylan", "bob_dylan.jpg"));
