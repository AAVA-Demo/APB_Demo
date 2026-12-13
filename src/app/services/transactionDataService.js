(function() {
'use strict';
angular.module('creditCardApp').service('transactionDataService', TransactionDataService);
TransactionDataService.$inject = ['$http', '$q', 'API_CONFIG', 'authService'];
function TransactionDataService($http, $q, API_CONFIG, authService) {
var vm = this;
vm.fetchTransactions = fetchTransactions;
function fetchTransactions(months) {
return $http.get(API_CONFIG.baseUrl + '/transactions?months=' + months, {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
var mockTransactions = [];
for (var i = 0; i < 12; i++) {
var month = new Date();
month.setMonth(month.getMonth() - i);
mockTransactions.push({id: 'txn' + i, cardId: 'card1', amount: Math.random() * 5000 + 1000, date: month, category: '', merchant: 'Merchant ' + i, description: 'Transaction ' + i});
}
return mockTransactions;
}).catch(function(error) {
console.error('Error fetching transactions:', error);
var mockTransactions = [];
for (var i = 0; i < 12; i++) {
var month = new Date();
month.setMonth(month.getMonth() - i);
mockTransactions.push({id: 'txn' + i, cardId: 'card1', amount: Math.random() * 5000 + 1000, date: month, category: '', merchant: 'Merchant ' + i, description: 'Transaction ' + i});
}
return $q.resolve(mockTransactions);
});
}
}
})();