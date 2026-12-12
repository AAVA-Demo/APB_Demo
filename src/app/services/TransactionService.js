(function() {
'use strict';
angular.module('creditCardApp')
.service('TransactionService', ['$http', '$q', function($http, $q) {
var self = this;
self.getTransactions = function(cardId) {
var url = cardId ? '/api/transactions?cardId=' + cardId : '/api/transactions';
return $http.get(url).then(function(response) {
return response.data;
}, function(error) {
var mockTransactions = self.generateMockTransactions(cardId);
return mockTransactions;
});
};
self.generateMockTransactions = function(cardId) {
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
var merchants = ['Restaurant A', 'Gas Station B', 'Store C', 'Airline D', 'Cinema E', 'Electric Co', 'Hospital F', 'University G', 'Other H'];
var transactions = [];
var cardIds = cardId ? [cardId] : ['card-001', 'card-002', 'card-003'];
for (var i = 0; i < 50; i++) {
var date = new Date();
date.setDate(date.getDate() - Math.floor(Math.random() * 180));
var categoryIndex = Math.floor(Math.random() * categories.length);
transactions.push({
transactionId: 'txn-' + (1000 + i),
cardId: cardIds[Math.floor(Math.random() * cardIds.length)],
amount: Math.round((Math.random() * 500 + 10) * 100) / 100,
category: categories[categoryIndex],
merchant: merchants[categoryIndex],
transactionDate: date.toISOString(),
description: 'Purchase at ' + merchants[categoryIndex]
});
}
return transactions;
};
}]);
})();