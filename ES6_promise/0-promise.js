export default function getResponseFromAPI(){
  return new Promise((resolve) => {
    resolve (true);
  });
}
const response = getResponseFromAPI();
console.log(response instanceof Promise);
