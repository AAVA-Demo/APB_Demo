(function() {
'use strict';
angular.module('creditCardDashboardApp').service('TransactionDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
const self = this;
self.getTransactions = function(dateRange, cardId) {
const deferred = $q.defer();
const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
const mockTransactions = [];
for (let i = 0; i < 100; i++) {
const date = new Date();
date.setDate(date.getDate() - Math.floor(Math.random() * 180));
mockTransactions.push({
transactionId: 'TXN' + (1000 + i),
cardId: ['CC001', 'CC002', 'CC003'][Math.floor(Math.random() * 3)],
amount: Math.floor(Math.random() * 5000) + 100,
category: categories[Math.floor(Math.random() * categories.length)],
merchant: 'Merchant ' + (i % 20),
transactionDate: date,
description: 'Transaction ' + i
});
}
let filtered = mockTransactions;
if (cardId) {
filtered = filtered.filter(t => t.cardId === cardId);
}
if (dateRange && dateRange.start && dateRange.end) {
filtered = filtered.filter(t => t.transactionDate >= dateRange.start && t.transactionDate <= dateRange.end);
}
deferred.resolve(filtered);
return deferred.promise;
};
}]);
})();