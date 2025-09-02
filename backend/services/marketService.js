const axios = require('axios');

const getMarketOverview = async () => {
    try {
        const { data } = await axios.get('https://api.coingecko.com/api/v3/global');
        return data;
    } catch (error) {
        console.error('Error fetching market overview:', error.message);
        throw new Error('Failed to fetch market overview');
    }
};

const getTopGainers = async () => {
    try {
        const { data } = await axios.get('https://api.coingecko.com/api/v3/coins/markets', {
            params: {
                vs_currency: 'usd',
                order: 'percent_change_24h_desc',
                per_page: 10,
                page: 1, // Make sure to fetch the first page
            },
        });
        return data;
    } catch (error) {
        console.error('Error fetching top gainers:', error.message);
        throw new Error('Failed to fetch top gainers');
    }
};

module.exports = { getMarketOverview, getTopGainers };
