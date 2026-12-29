//generates explainations for random facts using the OpenAI API

//import the openAI SDK
import OpenAI from 'openai';

//create and export an asynchronous function that takes a fact as input and returns an explanation
export async function generateExplanation(fact){
    //initialize the OpenAI client
    //this creates a client that authenticates the app with the OpenAI API using the API key stored in the environment variables.
    const client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });
    //send request to OpenAI
    const response = await client.responses.create({
        model: process.env.OPENAI_MODEL,
        instructions: `Explain the provided fact in 2-3 sentences. Keep the explanation informative, accurate, and easy to understand. Avoid using overly technical language or jargon. If the fact is false or misleading, provide a clear and concise explanation of why it is incorrect.`,
        input:fact
    });
    //extract the explanation
    //we only need the generated text from the response. exclude the additional info from OpenAI's response object.
    const explanation = response.output_text;
    //validate the explanation
    //prevents the app from continuing if OpenAI returns an empty or invalid explanation
    if(!explanation || !explanation.trim()){
        throw new Error("No explanation received from OpenAI API"); 
    }
    //return explanation
    //makes the explanation available to whichever function calls generateExplanation().
    return explanation;
}