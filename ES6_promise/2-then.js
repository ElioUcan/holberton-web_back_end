export default function handleResponseFromAPI(promise){
  return promise.then((a) => {
    console.log('Got a response from the API')
    return {status: 200, body: 'success'};
  }).catch((error) => {
      console.log('Got a response from the API')
      return new Error();
    })
}
const promise = Promise.resolve();
handleResponseFromAPI(promise);
