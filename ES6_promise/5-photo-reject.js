export default function uploadPhoto(fileName){
  return new Promise((reject) => {
    return reject(`Error: ${fileName} cannot be processed`);
  })
}
