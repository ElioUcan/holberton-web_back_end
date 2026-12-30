export default function signUpUser(firstName,lastName){
  return new Promise((resolve) => {
    return resolve({firstName, lastName});
  })
}

console.log(signUpUser("Bob", "Dylan"));
