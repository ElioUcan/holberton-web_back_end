import signUpUser from './4-user-promise.js';
import uploadPhoto from './5-photo-reject.js';

export default function handleProfileSignup(firstName, lastName, fileName){
  return Promise.allSettled([signUpUser(firstName, lastName), uploadPhoto(fileName)]).then((values) => {
    return values.map((f) => {
      if (f.reason){
        f.value = String(f.reason);
        delete f.reason;
      }
      return f;
    });
  })
}
