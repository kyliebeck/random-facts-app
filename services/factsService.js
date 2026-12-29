//Communicates with the Useless Facts API to retrieve random facts.

export async function getRandomFact(){
    //api request to the Useless Facts API to get a random fact
    //This sends a GET request to the Useless Facts API and waits for the response
    const response = await fetch(process.env.FACTS_API_URL);
    //check for unsuccessful responses
    //The response.ok property is true when the API returns a successful HTTP status code between 200 and 299.
    //If the API returns an error, we throw an exception so that the calling function can handle it.
    if(!response.ok){
        throw new Error(`Facts API error: ${response.status} ${response.statusText}`);
    }
    //parse the response
    //this converts the JSON response into a JavaScript object 
    const data = await response.json();
    //validate the fact
    //check if the fact is a string and not empty
    if(typeof data.text !== 'string' || data.text.trim() === ''){
        throw new Error('Invalid fact received from API');
    }
    //return the random fact
    return data.text;
}
