angular.module('creditCardApp').factory('transactionDataFactory', ['$http', '$q', 'authService', function($http, $q, authService) {
var factory = {};
factory.fetchTransactions = function(months) {
var deferred = $q.defer();
var token = authService.getToken();
$http({
method: 'GET',
url: '/api/transactions?months=' + (months || 12),
headers: {'Authorization': 'Bearer ' + token}
}).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var mockTransactions = [];
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
var merchants = ['Starbucks', 'Shell', 'Amazon', 'Delta Airlines', 'Netflix', 'Electric Co', 'CVS Pharmacy', 'Coursera', 'Walmart'];
for (var i = 0; i < 120; i++) {
var randomDate = new Date();
randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 365));
var catIndex = Math.floor(Math.random() * categories.length);
mockTransactions.push({
transactionId: 'txn-' + (i + 1),
date: randomDate,
merchant: merchants[catIndex],
category: categories[catIndex],
amount: Math.floor(Math.random() * 500) + 10,
cardId: 'card-00' + (Math.floor(Math.random() * 3) + 1)
});
}
deferred.resolve(mockTransactions);
});
return deferred.promise;
};
return factory;
}]);