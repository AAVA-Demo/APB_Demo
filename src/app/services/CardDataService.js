(function() {
'use strict';
angular.module('creditCardApp').factory('CardDataService', ['$http', '$q', function($http, $q) {
var API_BASE = '/api/cards';
var service = {
getTransactionHistory: getTransactionHistory,
getMonthlyTrends: getMonthlyTrends
};
return service;
function getTransactionHistory(cardId) {
var deferred = $q.defer();
$http.get(API_BASE + '/' + cardId + '/transactions')
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockTransactions = generateMockTransactions(cardId);
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
function getMonthlyTrends(cardId) {
var deferred = $q.defer();
$http.get(API_BASE + '/' + cardId + '/trends')
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockTrends = generateMockTrends(cardId);
deferred.resolve(mockTrends);
});
return deferred.promise;
}
function generateMockTransactions(cardId) {
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
var transactions = [];
for (var i = 0; i < 50; i++) {
transactions.push({
transactionId: 'txn' + i,
cardId: cardId,
amount: Math.floor(Math.random() * 500) + 10,
category: categories[Math.floor(Math.random() * categories.length)],
merchant: 'Merchant ' + i,
transactionDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
description: 'Transaction ' + i,
transactionType: 'Debit'
});
}
return transactions;
}
function generateMockTrends(cardId) {
var trends = [];
var months = ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06', '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12'];
for (var i = 0; i < months.length; i++) {
trends.push({
cardId: cardId,
month: months[i],
totalSpend: Math.floor(Math.random() * 3000) + 500,
transactionCount: Math.floor(Math.random() * 50) + 10
});
}
return trends;
}
}]);
})();