(function() {
'use strict';
angular.module('creditCardApp').factory('TransactionAPI', ['$http', 'API_BASE_URL', '$q', function($http, API_BASE_URL, $q) {
const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
const merchants = ['Amazon', 'Walmart', 'Shell Gas', 'Starbucks', 'Netflix', 'Uber', 'Target', 'Best Buy', 'Whole Foods', 'CVS Pharmacy'];
const generateMockTransactions = () => {
const transactions = [];
const cardIds = ['CC001', 'CC002', 'CC003'];
for (let i = 0; i < 100; i++) {
const monthOffset = Math.floor(i / 20);
const date = new Date();
date.setMonth(date.getMonth() - monthOffset);
date.setDate(Math.floor(Math.random() * 28) + 1);
transactions.push({
transactionId: 'TXN' + (1000 + i),
cardId: cardIds[Math.floor(Math.random() * cardIds.length)],
cardNumber: '**** ' + (1234 + Math.floor(Math.random() * 9000)),
transactionDate: date,
merchant: merchants[Math.floor(Math.random() * merchants.length)],
amount: Math.floor(Math.random() * 5000) + 100,
category: categories[Math.floor(Math.random() * categories.length)],
description: 'Purchase transaction',
status: Math.random() > 0.1 ? 'Posted' : 'Pending'
});
}
return transactions.sort((a, b) => b.transactionDate - a.transactionDate);
};
const mockTransactions = generateMockTransactions();
return {
fetchTransactions: function(filters) {
let filtered = [...mockTransactions];
if (filters) {
if (filters.cardIds && filters.cardIds.length > 0) {
filtered = filtered.filter(t => filters.cardIds.includes(t.cardId));
}
if (filters.startDate) {
filtered = filtered.filter(t => new Date(t.transactionDate) >= new Date(filters.startDate));
}
if (filters.endDate) {
filtered = filtered.filter(t => new Date(t.transactionDate) <= new Date(filters.endDate));
}
if (filters.merchant) {
filtered = filtered.filter(t => t.merchant.toLowerCase().includes(filters.merchant.toLowerCase()));
}
if (filters.category) {
filtered = filtered.filter(t => t.category === filters.category);
}
}
return $q.resolve(filtered);
},
fetchTransactionById: function(id) {
const transaction = mockTransactions.find(t => t.transactionId === id);
return $q.resolve(transaction);
}
};
}]);
})();