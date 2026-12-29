//Handles incoming HTTP requests and responses.
import express from 'express';
import dotenv from 'dotenv';
import { getRandomFact } from './services/factsService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK',
    message: 'Server is healthy'
  });
});

//endpoint
//Return an immediate confirmation
app.post('/facts', (req, res) => {
    res.status(202).json({
        message: 'Fact generation request accepted',
    });
    //Initiate background processing
    //calls your asynchronour service function, which returns a promise.
    getRandomFact()
    //handle successful processing
    //once the promise resolves, the retrieved fact is logged to the console.
    .then((fact) => {
      console.log("Random Fact:", fact);
      //handle unsuccessful processing
      //if the API request fails, the error is caught and logged 
    })
     .catch((error) => {
        console.error("Error retrieving random fact:", error.message);
      });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});