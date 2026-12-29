//coordinates the background processing workflow for generating random facts and explanations
//dedicated function responsible for coordinaating multiple services.
import { getRandomFact } from './services/factsService.js';
import { generateExplanation } from './services/openaiService.js';

export async function generateFact() {
//retrieve random fact. (calls function from factsService.js)
    const fact = await getRandomFact();
    //generate the explanation for the retrieved fact. (calls function from openaiService.js)
    //passes the retreived fact to my OpenAI service and waits for explanation
    const explanation = await generateExplanation(fact);
    //log the results to the console for debugging and verification
    console.log("Random Fact:", fact);
    console.log("Explanation:", explanation);
//return both values
return {
    fact,
    explanation
    };
}