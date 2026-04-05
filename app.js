// Sample initial data
let portfolio = [
    { symbol: 'BTC', amount: 0.5, price: 60000, change24h: 2.5 },
    { symbol: 'ETH', amount: 2.0, price: 3000, change24h: -1.2 },
    { symbol: 'SOL', amount: 10.0, price: 100, change24h: 5.0 }
];

// DOM Elements
const holdingsTableBody = document.getElementById('holdings-table-body');
const totalValueElement = document.getElementById('total-value');
const change24hElement = document.getElementById('change-24h');
const tokenForm = document.getElementById('token-form');
const tokenSymbolInput = document.getElementById('token-symbol');
const tokenAmountInput = document.getElementById('token-amount');

// Initialize the app
function init() {
    updatePortfolio();
    renderHoldings();
    setupEventListeners();
}

// Update portfolio summary
function updatePortfolio() {
    const totalValue = portfolio.reduce((sum, holding) => sum + (holding.amount * holding.price), 0);
    const totalChange24h = portfolio.reduce((sum, holding) => sum + (holding.amount * holding.price * holding.change24h / 100), 0);
    const changePercentage = totalValue > 0 ? (totalChange24h / totalValue) * 100 : 0;

    totalValueElement.textContent = formatCurrency(totalValue);
    change24hElement.textContent = `${changePercentage.toFixed(2)}%`;
    change24hElement.style.color = changePercentage >= 0 ? '#27ae60' : '#e74c3c';
}

// Render holdings table
function renderHoldings() {
    holdingsTableBody.innerHTML = '';
    
    portfolio.forEach(holding => {
        const row = document.createElement('tr');
        
        const value = holding.amount * holding.price;
        const changeClass = holding.change24h >= 0 ? 'positive' : 'negative';
        
        row.innerHTML = `
            <td>${holding.symbol}</td>
            <td>${holding.amount}</td>
            <td>${formatCurrency(holding.price)}</td>
            <td>${formatCurrency(value)}</td>
            <td class="${changeClass}">${holding.change24h >= 0 ? '+' : ''}${holding.change24h.toFixed(2)}%</td>
        `;
        
        holdingsTableBody.appendChild(row);
    });
}

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}

// Setup event listeners
function setupEventListeners() {
    tokenForm.addEventListener('submit', addToken);
}

// Add new token to portfolio
function addToken(e) {
    e.preventDefault();
    
    const symbol = tokenSymbolInput.value.toUpperCase().trim();
    const amount = parseFloat(tokenAmountInput.value);
    
    if (!symbol || isNaN(amount) || amount <= 0) {
        alert('Please enter valid token symbol and amount');
        return;
    }
    
    // In a real app, we would fetch the current price from an API
    // For this demo, we'll use a mock price
    const newHolding = {
        symbol,
        amount,
        price: Math.random() * 1000 + 10, // Mock price between $10 and $1010
        change24h: (Math.random() - 0.5) * 10 // Mock 24h change between -5% and +5%
    };
    
    portfolio.push(newHolding);
    updatePortfolio();
    renderHoldings();
    
    // Reset form
    tokenForm.reset();
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);