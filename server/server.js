const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app=express();
app.use(cors());
app.use(express.json());
 app.post("/translate", async (req, res) => {
    try {
        const { text , target } = req.body;
         const respone = await axios ({
            method: 'POST',
            url: 'https://google-translator9.p.rapidapi.com/v2',
            headers: {
                'x-rapidapi-key': process.env.RAPIDAPI_KEY,
                'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
                'content-type': 'application/json'
            },
            data: {
                q: text,
                source:'en',
                target: target,
                format: 'text'
            }
        }); 
        res.json(respone.data.data.translations[0].translatedText);
    } catch (error) {
        console.error("Error in translation:", error);
        res.status(500).json({ error: "Translation failed" });
    }
 });

 app.listen(5000 , () => {
    console.log("Server is running on port 5000");  
 });