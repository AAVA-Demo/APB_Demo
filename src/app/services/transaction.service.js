(function() {
'use strict';
angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getTransactions = function(dateRange) {
var deferred = $q.defer();
var params = '';
if (dateRange && dateRange.startDate && dateRange.endDate) {
params = '?start=' + dateRange.startDate + '&end=' + dateRange.endDate;
}
$http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + params).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var mockTransactions = self._generateMockTransactions();
deferred.resolve(mockTransactions);
});
return deferred.promise;
};
self._generateMockTransactions = function() {
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
var merchants = ['Restaurant A', 'Gas Station B', 'Store C', 'Airline D', 'Cinema E', 'Electric Co', 'Hospital F', 'University G', 'Other H'];
var cardIds = ['card1', 'card2', 'card3'];
var transactions = [];
var now = new Date();
for (var i = 0; i < 12; i++) {
var monthDate = new Date(now.getFullYear(), now.getMonth() - i, 15);
for (var j = 0; j < 20; j++) {
var txnDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.floor(Math.random() * 28) + 1);
var category = categories[Math.floor(Math.random() * categories.length)];
var merchant = merchants[Math.floor(Math.random() * merchants.length)];
var cardId = cardIds[Math.floor(Math.random() * cardIds.length)];
var amount = Math.floor(Math.random() * 500) + 10;
transactions.push({
transactionId: 'txn-' + i + '-' + j,
cardId: cardId,
amount: amount,
category: category,
merchant: merchant,
transactionDate: txnDate.toISOString(),
description: 'Purchase at ' + merchant
});
}
}
return transactions;
};
}]);
})();