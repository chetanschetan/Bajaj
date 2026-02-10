const getFibonacci = (n) => {
    if (n <= 0) return [];
    if (n === 1) return [0];
    
    let series = [0, 1];
    while (series.length < n) {
        let nextNumber = series[series.length - 1] + series[series.length - 2];
        series.push(nextNumber);
    }
    return series;
};

const getPrimes = (arr) => {
    return arr.filter(num => {
        if (num < 2) return false; 
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) return false;
        }
        return true;
    });
};

const gcd = (a, b) => {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
};

const getHCF = (arr) => {
    if (arr.length === 0) return 0;
    return arr.reduce((result, current) => gcd(result, current));
};

const getLCM = (arr) => {
    if (arr.length === 0) return 0;
    return arr.reduce((result, current) => {
        return (result * current) / gcd(result, current);
    });
};

const getAIResponse = async (model, question) => {
    const prompt = `${question}. Respond in exactly one single word only.`;
    
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        
        return response.text().trim().replace(/[^\w\s]/gi, '');
    } catch (error) {
        throw new Error("AI service failed: " + error.message);
    }
};

module.exports = { getFibonacci, getPrimes, getHCF, getLCM, getAIResponse};