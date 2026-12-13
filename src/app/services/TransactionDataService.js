(function() {
'use strict';
angular.module('creditCardApp').factory('TransactionDataService', ['$http', '$q', function($http, $q) {
var API_BASE = '/api/transactions';
var service = {
getTransactionsByCategory: getTransactionsByCategory,
getAllTransactions: getAllTransactions
};
return service;
function getTransactionsByCategory(category, dateRange) {
var deferred = $q.defer();
var params = {category: category};
if (dateRange) {
params.startDate = dateRange.start;
params.endDate = dateRange.end;
}
$http.get(API_BASE, {params: params})
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockTransactions = generateMockTransactionsByCategory(category);
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
function getAllTransactions(userId, dateRange) {
var deferred = $q.defer();
var params = {userId: userId};
if (dateRange) {
params.startDate = dateRange.start;
params.endDate = dateRange.end;
}
$http.get(API_BASE, {params: params})
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockTransactions = generateAllMockTransactions();
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
function generateMockTransactionsByCategory(category) {
var transactions = [];
for (var i = 0; i < 20; i++) {
transactions.push({
transactionId: 'txn_' + category + '_' + i,
cardId: 'card' + (Math.floor(Math.random() * 3) + 1),
amount: Math.floor(Math.random() * 300) + 20,
category: category,
merchant: category + ' Merchant ' + i,
transactionDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
description: category + ' purchase',
transactionType: 'Debit'
});
}
return transactions;
}
function generateAllMockTransactions() {
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
var transactions = [];
for (var i = 0; i < 100; i++) {
transactions.push({
transactionId: 'txn_all_' + i,
cardId: 'card' + (Math.floor(Math.random() * 3) + 1),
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
}]);
})();