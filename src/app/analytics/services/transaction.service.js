(function() {
'use strict';
angular.module('creditCard.analytics').factory('TransactionService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
const service = {
getTransactions: getTransactions
};
return service;
function getTransactions(startDate, endDate) {
const url = `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.transactions}?startDate=${startDate}&endDate=${endDate}`;
return $http.get(url).then(response => response.data).catch(error => {
const mockTransactions = generateMockTransactions();
return mockTransactions;
});
}
function generateMockTransactions() {
const categories = ['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const merchants = ['Restaurant A','Gas Station B','Mall C','Airline D','Cinema E','Electric Co','Hospital F','School G','Store H'];
const transactions = [];
const now = new Date();
for (let i = 0; i < 6; i++) {
const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
const txCount = 15 + Math.floor(Math.random() * 10);
for (let j = 0; j < txCount; j++) {
const day = 1 + Math.floor(Math.random() * 28);
const txDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);
const category = categories[Math.floor(Math.random() * categories.length)];
transactions.push({
transactionId: `TX${i}${j}${Date.now()}`,
cardId: 'CC00' + (1 + Math.floor(Math.random() * 3)),
amount: 100 + Math.random() * 2000,
category: category,
merchant: merchants[Math.floor(Math.random() * merchants.length)],
transactionDate: txDate.toISOString(),
description: `Purchase at ${category}`
});
}
}
return transactions;
}
}]);
})();