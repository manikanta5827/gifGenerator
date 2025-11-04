export const handler = async (event) => {
  const url = "https://g.tenor.com/v1/search";
  const key = "LIVDSRZULELA";

  let query = event.queryStringParameters.query;

  if(!query){
    return {
      statusCode: 400,
      body: JSON.stringify({
        error: "Missing query parameter"
      })
    }
  }
  const res = await fetch(`${url}?q=${query}&key=${key}&limit=1`);
  if(!res.ok){
    throw new Error(`HTTP error status: ${res.status}`);
  }
  const data = await res.json();
  return {
    statusCode: 200,
    body: JSON.stringify(data.results[0].media[0].gif.url)
  };
};
