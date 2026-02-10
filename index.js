const express = require('express');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const logic = require('./logic'); 

dotenv.config();
const app = express();
app.use(express.json()); 

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

app.get('/health', (req, res) => {
    res.json({
        is_success: true,
        official_email: process.env.CHITKARA_EMAIL
    });
});

app.post('/bfhl', async (req, res) => {
    try {
        const keysInRequest = Object.keys(req.body);
        const activeKey = keysInRequest[0];
        const userInput = req.body[activeKey];

        if (keysInRequest.length !== 1) {
            return res.status(400).json({ is_success: false, message: "Send exactly one key." });
        }

        let resultData;

        if (activeKey === 'fibonacci') {
            resultData = logic.getFibonacci(userInput);
        } 
        else if (activeKey === 'prime') {
            resultData = logic.getPrimes(userInput);
        } 
        else if (activeKey === 'lcm') {
            resultData = logic.getLCM(userInput);
        } 
        else if (activeKey === 'hcf') {
            resultData = logic.getHCF(userInput);
        } 
        else if (activeKey === 'AI') {
            const prompt = userInput + ". Respond in only one single word.";
            const aiResult = await model.generateContent(prompt);
            // resultData = aiResult.response.text().trim();
            const response = await result.response;
            resultData = response.text().trim().replace(/[^\w\s]/gi, '');
        } 
        else {
            return res.status(400).json({ is_success: false, message: "Invalid key name." });
        }

        res.status(200).json({
            is_success: true,
            official_email: process.env.CHITKARA_EMAIL,
            data: resultData
        });

    } catch (error) {
        res.status(500).json({ is_success: false, error: "Something went wrong on the server." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running! Test it at http://localhost:${PORT}/health`);
});