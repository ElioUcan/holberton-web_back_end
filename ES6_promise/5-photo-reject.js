export default function uploadPhoto(fileName){
  return new Promise((reject) => {
    return reject(new Error(`${fileName} cannot be processed`));
  })
}
console.log(uploadPhoto('guillaume.jpg'));
