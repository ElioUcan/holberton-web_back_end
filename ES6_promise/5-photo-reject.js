export default function uploadPhoto(fileName){
  return new Promise((reject) => {
    return reject(new Error(`Error: ${fileName} cannot be processed`));
  })
}
