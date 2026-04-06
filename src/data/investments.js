// Historical price generation for sparklines (30 days of mock tracking vectors)
const generateSparkline = (start, end, volatility) => {
    let current = start;
    const history = [];
    for (let i = 0; i < 30; i++) {
        history.push({ value: Number(current.toFixed(2)) });
        const step = (end - start) / 30; // Linear vectoring
        const noise = (Math.random() - 0.5) * volatility;
        current += step + noise;
    }
    history.push({ value: end });
    return history;
};

export const mockInvestments = {
    overview: {
        totalPortfolioValue: 24500.50,
        profitOrLoss: 4200.75,
        growthPercentage: 20.69
    },
    assets: [
        {
            id: 'ast-001',
            name: 'Apple Inc. (AAPL)',
            type: 'Stock',
            investedAmount: 5000,
            currentValue: 6200.50,
            sparkline: generateSparkline(5000, 6200.50, 80)
        },
        {
            id: 'ast-002',
            name: 'Ethereum (ETH)',
            type: 'Crypto',
            investedAmount: 2000,
            currentValue: 3100.20,
            sparkline: generateSparkline(2000, 3100.20, 200)
        },
        {
            id: 'ast-003',
            name: 'Tesla (TSLA)',
            type: 'Stock',
            investedAmount: 8000,
            currentValue: 7500.00,
            sparkline: generateSparkline(8000, 7500.00, 150)
        },
        {
            id: 'ast-004',
            name: 'S&P 500 ETF (VOO)',
            type: 'Index Fund',
            investedAmount: 10000,
            currentValue: 11500.00,
            sparkline: generateSparkline(10000, 11500.00, 50)
        },
        {
            id: 'ast-005',
            name: 'Bitcoin (BTC)',
            type: 'Crypto',
            investedAmount: 4000,
            currentValue: 3800.00, // Loss mapping
            sparkline: generateSparkline(4000, 3800.00, 400)
        }
    ]
};
